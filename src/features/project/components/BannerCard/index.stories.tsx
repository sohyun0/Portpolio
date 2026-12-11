import { BannerCard } from ".";

import type { Meta, StoryObj } from "@storybook/nextjs-vite";
const meta = {
  title: "Subpage/BannerCard",
  component: BannerCard,
  args: {
    name: "ClassCloud",
    title: "온라인 교육 플랫폼",
    description: "강의를 고르고, 배우고, 평가받는 곳",
    cover: true,
  },
} satisfies Meta<typeof BannerCard>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Cover: Story = {};
export const Detail: Story = {
  args: {
    cover: false,
    eyebrow: "01 / 수강 신청",
    title: "수강할 강의를 고르고 결제하기",
    description: "강의 상세에서 회차와 교육비를 확인합니다.",
  },
};
