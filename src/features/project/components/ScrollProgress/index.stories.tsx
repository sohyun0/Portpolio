import { ScrollProgress } from ".";

import type { Meta, StoryObj } from "@storybook/nextjs-vite";

const meta = {
  title: "Subpage/ScrollProgress",
  component: ScrollProgress,
  args: { value: 40 },
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof ScrollProgress>;

export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Start: Story = { args: { value: 0 } };
export const Complete: Story = { args: { value: 100 } };
