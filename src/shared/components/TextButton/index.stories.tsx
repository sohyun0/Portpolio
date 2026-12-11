import { ArrowLeft, ArrowRight } from "lucide-react";

import { TextButton } from ".";

import type { Meta, StoryObj } from "@storybook/nextjs-vite";

const meta = {
  title: "공통/TextButton",
  component: TextButton,
  args: { children: "프로젝트 보기" },
} satisfies Meta<typeof TextButton>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const LeftIcon: Story = {
  args: { icon: <ArrowLeft />, iconPosition: "left" },
};
export const RightIcon: Story = { args: { icon: <ArrowRight /> } };
