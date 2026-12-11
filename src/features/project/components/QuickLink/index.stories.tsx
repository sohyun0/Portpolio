import { QuickLink } from ".";

import type { Meta, StoryObj } from "@storybook/nextjs-vite";
const meta = {
  title: "Subpage/QuickLink",
  component: QuickLink,
  args: { href: "#background", number: "01", label: "배경과 역할" },
} satisfies Meta<typeof QuickLink>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Current: Story = { args: { current: true } };
