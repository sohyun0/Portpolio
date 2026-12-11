import { SelectedWorkImage } from ".";

import type { Meta, StoryObj } from "@storybook/nextjs-vite";

const meta = {
  title: "Main/SelectedWorkImage",
  component: SelectedWorkImage,
  args: { project: "design-system", alt: "디자인 시스템 미리보기" },
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof SelectedWorkImage>;
export default meta;
type Story = StoryObj<typeof meta>;
export const DesignSystem: Story = {};
export const ClassCloud: Story = {
  args: { project: "classcloud", alt: "ClassCloud 미리보기" },
};
export const Etland: Story = {
  args: { project: "etland", alt: "전자랜드 미리보기" },
};
export const Plango: Story = {
  args: { project: "plango", alt: "Plango 미리보기" },
};
export const Reboot: Story = {
  args: { project: "reboot", alt: "RE:BOOT 미리보기" },
};
