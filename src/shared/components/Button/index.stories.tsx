import { ArrowLeft, ArrowRight } from "lucide-react";

import { Button } from ".";

import type { Meta, StoryObj } from "@storybook/nextjs-vite";

const meta = {
  title: "공통/Button",
  component: Button,
  args: { children: "프로젝트 살펴보기" },
  argTypes: {
    color: {
      control: "select",
      options: ["primary", "neon", "black", "white", "gray"],
    },
    shape: { control: "inline-radio", options: ["square", "round"] },
  },
} satisfies Meta<typeof Button>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Round: Story = { args: { shape: "round" } };
export const LeftIcon: Story = {
  args: { icon: <ArrowLeft />, iconPosition: "left" },
};
export const RightIcon: Story = { args: { icon: <ArrowRight /> } };
export const Colors: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
      {(["primary", "neon", "black", "white", "gray"] as const).map((color) => (
        <Button key={color} color={color}>
          프로젝트 살펴보기
        </Button>
      ))}
    </div>
  ),
};
