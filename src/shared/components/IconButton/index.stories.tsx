import { ChevronLeft, ChevronRight } from "lucide-react";

import { IconButton } from ".";

import type { Meta, StoryObj } from "@storybook/nextjs-vite";

const meta = {
  title: "공통/IconButton",
  component: IconButton,
  args: { "aria-label": "이전", icon: <ChevronLeft strokeWidth={1.5} /> },
} satisfies Meta<typeof IconButton>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Small: Story = {};
export const Medium: Story = {
  args: {
    size: "md",
    "aria-label": "다음",
    icon: <ChevronRight strokeWidth={2} />,
  },
};
