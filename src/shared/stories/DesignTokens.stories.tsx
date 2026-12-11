import tokenSource from "../../../tokens/design-token.json";
import tokenCss from "../styles/design-tokens.css?raw";

import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import type { CSSProperties } from "react";

interface Token {
  name: string;
  type: string;
  value: unknown;
  layer: string;
}

function collectTokens(
  group: Record<string, unknown>,
  layer: string,
  path: string[] = [],
): Token[] {
  return Object.entries(group).flatMap(([key, value]) => {
    if (key.startsWith("$") || !value || typeof value !== "object") return [];
    const item = value as Record<string, unknown>;
    const name = [...path, key];
    if ("$value" in item && typeof item.$type === "string") {
      return [
        { name: name.join("."), type: item.$type, value: item.$value, layer },
      ];
    }
    return collectTokens(item, layer, name);
  });
}

const source = tokenSource as Record<string, unknown>;
const tokenSets = tokenSource.$metadata.tokenSetOrder;
const tokens = tokenSets.flatMap((name) => {
  const group = source[name];
  if (!group || typeof group !== "object") return [];
  return collectTokens(group as Record<string, unknown>, name);
});
const cssName = (name: string) =>
  name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

function ColorSwatch({ token }: { token: Token }) {
  const variable = `--${token.layer.includes("Semantic") ? "color" : "portfolio"}-${cssName(token.name)}`;
  return (
    <article className="overflow-hidden rounded-lg border border-gray-200 bg-white">
      <div
        className="h-20 border-b border-gray-200"
        style={{ background: `var(${variable})` }}
      />
      <div className="space-y-1 p-3 text-sm">
        <strong className="block break-words">{token.name}</strong>
        <code className="block break-all text-xs">{variable}</code>
        <span className="block break-all text-xs text-gray-600">
          원본 {String(token.value)}
        </span>
      </div>
    </article>
  );
}

function TypographySample({ token }: { token: Token }) {
  const utility = `type-${cssName(token.name)}`;
  const block =
    tokenCss.match(
      new RegExp(`@utility ${utility} \\{([\\s\\S]*?)\\n\\}`),
    )?.[1] ?? "";
  const declarations = block
    .split(";")
    .map((item) => item.trim())
    .filter(Boolean);
  const style = Object.fromEntries(
    declarations
      .filter((item) => !item.startsWith("--"))
      .map((item) => {
        const separator = item.indexOf(":");
        const key = item
          .slice(0, separator)
          .replace(/-([a-z])/g, (_, letter: string) => letter.toUpperCase());
        return [key, item.slice(separator + 1).trim()];
      }),
  ) as CSSProperties;
  return (
    <article className="border-b border-gray-200 py-6">
      <div className="mb-4 flex flex-wrap items-baseline gap-3 text-sm">
        <strong>{token.name}</strong>
        <code>{utility}</code>
      </div>
      <p style={style} className="break-words">
        하나의 화면에도 여러 모습이 있습니다. Portfolio 2026
      </p>
      <p className="mt-3 text-xs text-gray-600">
        {style.fontFamily} · {style.fontSize} · {style.fontWeight} · 행간{" "}
        {style.lineHeight} · 자간 {style.letterSpacing}
      </p>
    </article>
  );
}

function TokenOverview() {
  const colors = tokens.filter((token) => token.type === "color");
  const typography = tokens.filter((token) => token.type === "typography");
  const shadows = tokens.filter((token) => token.type === "boxShadow");
  return (
    <main className="mx-auto max-w-6xl space-y-14 p-6 text-gray-900 md:p-10">
      <header>
        <h1 className="text-3xl font-bold">디자인 토큰</h1>
        <p className="mt-2 text-gray-600">
          Figma에서 가져온 컬러, 텍스트 스타일과 그림자를 확인합니다.
        </p>
      </header>
      {["Primitives", "Semantic"].map((layer) => (
        <section key={layer}>
          <h2 className="mb-2 text-2xl font-bold">{layer} 컬러</h2>
          <p className="mb-5 text-sm text-gray-600">
            {layer === "Primitives"
              ? "기본 색상 값"
              : "역할별 색상과 기본 색상의 참조"}
          </p>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {colors
              .filter((token) => token.layer.includes(layer))
              .map((token) => (
                <ColorSwatch key={token.name} token={token} />
              ))}
          </div>
        </section>
      ))}
      <section>
        <h2 className="text-2xl font-bold">타이포그래피</h2>
        <p className="mt-2 text-sm text-gray-600">
          각 이름을 Tailwind 클래스에 사용합니다. SUIT와 Outfit을 불러오며,
          네트워크에 연결할 수 없으면 대체 글꼴이 표시됩니다.
        </p>
        {typography.map((token) => (
          <TypographySample key={token.name} token={token} />
        ))}
      </section>
      <section>
        <h2 className="mb-5 text-2xl font-bold">그림자</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {shadows.map((token) => {
            const name = cssName(token.name).replace(/^shadow-/, "");
            return (
              <article
                key={token.name}
                className="rounded-lg bg-white p-6"
                style={{ boxShadow: `var(--shadow-${name})` }}
              >
                <strong>{token.name}</strong>
                <code className="mt-2 block text-sm">shadow-{name}</code>
              </article>
            );
          })}
        </div>
      </section>
    </main>
  );
}

const meta = {
  title: "기초/디자인 토큰",
  component: TokenOverview,
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof TokenOverview>;
export default meta;
export const Overview: StoryObj<typeof meta> = {};
