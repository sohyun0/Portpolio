import { Container } from ".";

import type { Meta, StoryObj } from "@storybook/nextjs-vite";
const meta = {
  title: "공통/Container",
  component: Container,
  parameters: { layout: "fullscreen" },
  args: {
    children: <p>최대 콘텐츠 폭 85rem · 좌우 여백 포함 전체 폭 90rem</p>,
  },
} satisfies Meta<typeof Container>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Section: Story = {};
export const Main: Story = { args: { as: "main" } };
export const Div: Story = { args: { as: "div" } };
