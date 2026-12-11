import { cssName, tokens } from "./token-data";

import type { Meta, StoryObj } from "@storybook/nextjs-vite";

function ShadowTokens() {
  const shadows = tokens.filter((token) => token.type === "boxShadow");
  return (
    <main data-design-token className="w-full p-6 text-gray-900 md:p-10">
      <h1 className="mb-5 text-3xl font-bold">그림자</h1>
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
    </main>
  );
}
const meta = {
  title: "Design Token/Shadow",
  component: ShadowTokens,
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof ShadowTokens>;
export default meta;
export const Overview: StoryObj<typeof meta> = {};
