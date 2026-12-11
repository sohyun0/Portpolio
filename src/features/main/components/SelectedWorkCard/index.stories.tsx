import { SelectedWorkImage } from "../SelectedWorkImage";
import { SelectedWorkCard } from ".";

import type { Meta, StoryObj } from "@storybook/nextjs-vite";
const meta = {
  title: "Main/SelectedWorkCard",
  component: SelectedWorkCard,
  parameters: {
    layout: "fullscreen",
  },
  args: {
    category: "디자인 시스템 · 2023.07–09",
    title: "TCK Design System",
    description: "여러 프로젝트에서 활용할 관리자 UI와 사용 가이드 구현",
    href: "/projects/design-system",
    image: <SelectedWorkImage project="design-system" alt="" />,
  },
} satisfies Meta<typeof SelectedWorkCard>;
export default meta;
type Story = StoryObj<typeof meta>;
export const ImageLeft: Story = {};
export const ImageRight: Story = { args: { imagePosition: "right" } };

export const WithoutLink: Story = { args: { href: undefined } };
