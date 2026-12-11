import { Step } from ".";

import type { Meta, StoryObj } from "@storybook/nextjs-vite";
const meta = {
  title: "Subpage/Step",
  component: Step,
  args: {
    title: "예제와 상태 확인",
    description: "렌더링 예시, 클래스, 옵션 확인",
    number: "01",
  },
} satisfies Meta<typeof Step>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Inline: Story = {};
export const Block: Story = { args: { display: "block" } };
export const Circle: Story = { args: { numberStyle: "circle" } };
export const CircleBlock: Story = {
  args: { numberStyle: "circle", display: "block" },
};
export const Point: Story = { args: { number: undefined, point: true } };

export const PointMedium: Story = {
  args: { number: undefined, point: true, pointSize: "md" },
};
export const PointLarge: Story = {
  args: { number: undefined, point: true, pointSize: "lg" },
};
