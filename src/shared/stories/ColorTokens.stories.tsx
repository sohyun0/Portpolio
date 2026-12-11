import { cssName, groupColors } from "./token-data";

import type { Token } from "./token-data";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";

function ColorSwatch({ token }: { token: Token }) {
  const variable = `--${token.layer.includes("Semantic") ? "color" : "portfolio"}-${cssName(token.name)}`;
  return (
    <article className="min-w-0 overflow-hidden rounded-lg border border-gray-200 bg-white">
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

function ColorTokens({ layer }: { layer: "Primitives" | "Semantic" }) {
  return (
    <main
      data-design-token
      className="w-full space-y-10 p-6 text-gray-900 md:p-10"
    >
      <header>
        <h1 className="text-3xl font-bold">{layer} 컬러</h1>
        <p className="mt-2 text-gray-600">
          {layer === "Primitives"
            ? "기본 색상을 컬러 계열별로 확인합니다."
            : "색상의 역할과 기본 색상 참조를 확인합니다."}
        </p>
      </header>
      {groupColors(layer).map(([group, items]) => (
        <section key={group}>
          <h2 className="mb-4 text-xl font-bold">{group}</h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-5">
            {items.map((token) => (
              <ColorSwatch key={token.name} token={token} />
            ))}
          </div>
        </section>
      ))}
    </main>
  );
}
const meta = {
  title: "Design Token/Color",
  component: ColorTokens,
  parameters: { layout: "fullscreen" },
  args: { layer: "Primitives" },
} satisfies Meta<typeof ColorTokens>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Primitives: Story = {};
export const Semantic: Story = { args: { layer: "Semantic" } };
