import { ContributionList } from ".";

import type { Meta, StoryObj } from "@storybook/nextjs-vite";
const meta = {
  title: "Subpage/ContributionList",
  component: ContributionList,
  args: {
    label: "수강생·서비스 공용",
    description: "강의 탐색·구매, 내 강의실, 마이페이지와 공용 화면 · 반응형",
    count: "71개",
  },
} satisfies Meta<typeof ContributionList>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Point: Story = { args: { variant: "point" } };
export const PointBlock: Story = {
  args: { variant: "point-block", sublabel: "주요 화면", count: undefined },
};
