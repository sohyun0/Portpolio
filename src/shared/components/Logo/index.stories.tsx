import { Logo } from ".";

import type { Meta, StoryObj } from "@storybook/nextjs-vite";

const meta = { title: "공통/Logo", component: Logo } satisfies Meta<
  typeof Logo
>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Dark: Story = {};
export const Light: Story = {
  args: { tone: "light" },
  parameters: { backgrounds: { default: "dark" } },
  decorators: [
    (Story) => (
      <div style={{ background: "#171e1e", padding: "1rem" }}>
        <Story />
      </div>
    ),
  ],
};
