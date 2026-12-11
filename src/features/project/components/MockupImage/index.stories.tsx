import { MockupImage } from ".";

import type { Meta, StoryObj } from "@storybook/nextjs-vite";
const meta = {
  title: "Subpage/MockupImage",
  component: MockupImage,
  args: {
    children: <div style={{ height: "12.5rem", background: "#eef2ff" }} />,
  },
} satisfies Meta<typeof MockupImage>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Soft: Story = {};
export const DefaultShadow: Story = { args: { shadow: "default" } };
export const NoShadow: Story = { args: { shadow: "none" } };
export const Outline: Story = { args: { outline: true } };
