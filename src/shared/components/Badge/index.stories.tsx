import { Badge } from ".";

import type { Meta, StoryObj } from "@storybook/nextjs-vite";

const meta = {
  title: "공통/Badge",
  component: Badge,
  args: { children: "팀 프로젝트" },
} satisfies Meta<typeof Badge>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const PositiveTint: Story = {
  args: { variant: "positive-tint", children: "변경 후" },
};
export const Positive: Story = {
  args: { variant: "positive", children: "변경 후" },
};
export const NegativeTint: Story = {
  args: { variant: "negative-tint", children: "변경 전" },
};
export const Negative: Story = {
  args: { variant: "negative", children: "변경 전" },
};
