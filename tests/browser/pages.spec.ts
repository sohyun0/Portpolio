import path from "node:path";
import { expect, test } from "playwright/test";
import type { Page } from "playwright/test";

const routes = [
  ["/", /MAKE\s*IT\s*WORK/],
  ["/projects/design-system", /TCK Design System/],
  ["/projects/classcloud", /ClassCloud/],
  ["/projects/etland", /전자랜드 영업/],
] as const;

// Representative captures plus the current CSS breakpoints and their neighbours.
const captures = new Set([1440, 768, 375]);
const edges = [575, 576, 700, 768, 900, 1024];
const widths = [
  ...new Set([
    ...captures,
    320,
    1020,
    1920,
    ...edges.flatMap((w) => [w - 1, w, w + 1]),
  ]),
].sort((a, b) => b - a);

async function checkAssets(page: Page) {
  const assets = await page.evaluate(async () => {
    await document.fonts.ready;
    const fonts = Array.from(document.fonts);
    const images = Array.from(document.images);
    const failedImages = await Promise.all(
      images.map(async (image) => {
        // Include offscreen assets in the full-page capture.
        image.loading = "eager";
        try {
          await image.decode();
          return null;
        } catch {
          return image.currentSrc || image.src;
        }
      }),
    );
    return {
      failedImages: failedImages.filter(Boolean),
      failedFonts: fonts
        .filter((f) => f.status === "error")
        .map((f) => f.family + " " + f.weight),
      loaded: fonts.filter((f) => f.status === "loaded").map((f) => f.family),
    };
  });
  expect(assets.failedFonts).toEqual([]);
  expect(assets.loaded).toContain("SUIT Variable");
  expect(assets.failedImages).toEqual([]);
}

async function checkNavigation(page: Page) {
  const toggle = page.getByRole("button", { name: "메뉴 열기" });
  const menu = page.getByRole("navigation", { name: "주 메뉴" });
  await toggle.focus();
  await page.keyboard.press("Enter");
  await expect(menu).toBeVisible();
  await page.keyboard.press("Tab");
  await expect(menu.getByRole("link").first()).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(menu).toBeHidden();
  await expect(toggle).toBeFocused();
}

async function checkDetail(page: Page) {
  const carousel = page.locator('[aria-roledescription="캐러셀"]').first();
  await carousel.getByRole("button", { name: "다음 슬라이드" }).press("Enter");
  await expect(
    carousel.getByRole("button", { name: "2번 슬라이드" }),
  ).toHaveAttribute("aria-current", "true");
  const link = page
    .getByRole("navigation", { name: "이 프로젝트의 목차" })
    .getByRole("link")
    .first();
  const href = await link.getAttribute("href");
  if (!href || !/^#[\w-]+$/.test(href))
    throw new Error("목차 대상이 올바르지 않습니다.");
  await link.press("Enter");
  await expect(page.locator(href)).toBeInViewport();
  expect(new URL(page.url()).hash).toBe(href);
}

for (const [route, title] of routes) {
  test(route, async ({ page }, info) => {
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));
    const fontDir = process.env.SUIT_FONT_DIR;
    if (fontDir) {
      console.log("SUIT 원본 파일 사용 · CDN 연결은 미검증");
      await page.route(
        "https://cdn.jsdelivr.net/gh/projectnoonnu/noonfonts_suit@1.0/SUIT-*.woff2",
        async (fontRoute) => {
          const file = path.basename(
            new URL(fontRoute.request().url()).pathname,
          );
          await fontRoute.fulfill({
            path: path.join(fontDir, file),
            contentType: "font/woff2",
            headers: { "Access-Control-Allow-Origin": "*" },
          });
        },
      );
    }
    const response = await page.goto(route);
    await expect(page).toHaveURL(route);
    expect(response?.status()).toBe(200);
    await expect(page.locator("main h1")).toHaveText(title);
    for (const width of widths) {
      await page.setViewportSize({ width, height: width <= 576 ? 812 : 960 });
      await page.evaluate(
        () =>
          new Promise<void>((resolve) =>
            requestAnimationFrame(() => requestAnimationFrame(() => resolve())),
          ),
      );
      if (captures.has(width)) {
        await checkAssets(page);
        await page.screenshot({
          path: info.outputPath(width + ".png"),
          fullPage: true,
          animations: "disabled",
        });
      }
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - innerWidth,
      );
      expect
        .soft(overflow, route + " @ " + width + "px")
        .toBeLessThanOrEqual(0);
    }
    // The final viewport is the narrowest. Keep the open button and its focus ring on screen.
    const button = page.getByRole("button", { name: "메뉴 열기" });
    await expect(button).toBeInViewport({ ratio: 1 });
    await checkNavigation(page);
    if (route === "/")
      await page.screenshot({ path: info.outputPath("320-focus.png") });
    if (route !== "/") await checkDetail(page);
    expect(errors).toEqual([]);
  });
}
