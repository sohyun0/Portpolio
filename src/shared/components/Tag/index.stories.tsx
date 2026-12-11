import { Tag } from ".";

import type { Meta, StoryObj } from "@storybook/nextjs-vite";

const meta = {
  title: "공통/Tag",
  component: Tag,
  args: { children: "UI System" },
} satisfies Meta<typeof Tag>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Round: Story = {};
export const RoundSquare: Story = { args: { shape: "round-square" } };
export const Square: Story = {
  args: { shape: "square", children: "01 / BACKGROUND" },
};
