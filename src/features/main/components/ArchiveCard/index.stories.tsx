import { ArchiveCard } from ".";

import type { Meta, StoryObj } from "@storybook/nextjs-vite";
const meta = {
  title: "Main/ArchiveCard",
  component: ArchiveCard,
  args: {
    category: "커뮤니티",
    title: "RE:BOOT",
    description: "팀 프로젝트 · 역할·상태별 모임 카드와 마이페이지 UI",
    date: "2026.03 ~ 04",
    href: "/projects/reboot",
  },
} satisfies Meta<typeof ArchiveCard>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Line: Story = {};
export const Background: Story = { args: { variant: "background" } };
export const WithBadge: Story = {
  args: { variant: "background", badge: "팀 프로젝트" },
};

export const WithoutLink: Story = { args: { href: undefined } };
