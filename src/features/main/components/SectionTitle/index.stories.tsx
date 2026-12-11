import { SectionTitle } from ".";

import type { Meta, StoryObj } from "@storybook/nextjs-vite";
const meta = {
  title: "Main/SectionTitle",
  component: SectionTitle,
  args: { title: "About", description: "소개 · 기술 · 연락처" },
} satisfies Meta<typeof SectionTitle>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const LongTitle: Story = {
  args: { title: "Selected Work", description: "프로젝트와 구현 과정" },
};
