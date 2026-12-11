import tokenCss from "../styles/design-tokens.css?raw";
import { cssName, tokens } from "./token-data";

import type { Token } from "./token-data";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import type { CSSProperties } from "react";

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
  const size = Number.parseFloat(String(style.fontSize));
  const sample =
    size >= 72
      ? "Portfolio"
      : size >= 48
        ? "여러 모습"
        : "하나의 화면에도 여러 모습이 있습니다.";
  return (
    <article className="border-b border-gray-200 py-6">
      <div className="mb-4 flex flex-wrap items-baseline gap-3 text-sm">
        <strong>{token.name}</strong>
        <code>{utility}</code>
      </div>
      <div
        className="overflow-x-auto overflow-y-hidden py-3"
        tabIndex={0}
        role="region"
        aria-label={`${token.name} 글꼴 예시`}
      >
        <p style={style} className="w-max whitespace-nowrap">
          {sample}
        </p>
      </div>
      <p className="mt-3 text-xs text-gray-600">
        {style.fontFamily ?? "SUIT Variable (기본 글꼴)"} · {style.fontSize} ·{" "}
        {style.fontWeight} · 행간 {style.lineHeight} · 자간{" "}
        {style.letterSpacing}
      </p>
    </article>
  );
}
function TypographyTokens() {
  return (
    <main data-design-token className="w-full p-6 text-gray-900 md:p-10">
      <h1 className="text-3xl font-bold">타이포그래피</h1>
      <p className="mt-2 text-sm text-gray-600">
        각 이름을 Tailwind 클래스에 사용합니다. 긴 문구는 줄바꿈하지 않고 가로로
        확인합니다.
      </p>
      {tokens
        .filter((token) => token.type === "typography")
        .map((token) => (
          <TypographySample key={token.name} token={token} />
        ))}
    </main>
  );
}
const meta = {
  title: "Design Token/Typography",
  component: TypographyTokens,
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof TypographyTokens>;
export default meta;
export const Overview: StoryObj<typeof meta> = {};
