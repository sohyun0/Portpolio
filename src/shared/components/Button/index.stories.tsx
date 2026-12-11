import { ArrowLeft, ArrowRight } from "lucide-react";
import { expect, fn, userEvent } from "storybook/test";

import { Button } from ".";

import type { Meta, StoryObj } from "@storybook/nextjs-vite";

const meta = {
  title: "공통/Button",
  component: Button,
  parameters: {
    docs: {
      description: {
        component:
          '동작에는 기본 button을, 외부 주소에는 `as="a"`와 `href`를, 내부 경로에는 `as="link"`와 `href`를 사용합니다. disabled는 button에만 사용할 수 있습니다.',
      },
    },
  },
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
export const ExternalLink: Story = {
  args: { as: "a", href: "https://example.com", children: "외부 사이트" },
};
export const InternalLink: Story = {
  args: { as: "link", href: "/projects", children: "프로젝트" },
};
export const Disabled: Story = { args: { disabled: true } };
export const Keyboard: Story = {
  args: { onClick: fn() },
  play: async ({ canvas, args }) => {
    const button = canvas.getByRole("button", { name: "프로젝트 살펴보기" });
    button.focus();
    await userEvent.keyboard("{Enter}");
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  },
};
export const LeftIcon: Story = {
  args: { icon: <ArrowLeft />, iconPosition: "left" },
};
export const RightIcon: Story = { args: { icon: <ArrowRight /> } };
export const Colors: Story = {
  render: () => (
    <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
      {(["primary", "neon", "black", "white", "gray"] as const).map((color) => (
        <Button key={color} color={color}>
          프로젝트 살펴보기
        </Button>
      ))}
    </div>
  ),
};
