import { useState } from "react";

import { expect } from "storybook/test";

import { TabFilter } from ".";

import type { Meta, StoryObj } from "@storybook/nextjs-vite";

const meta = {
  title: "공통/TabFilter",
  component: TabFilter,
  args: {
    label: "프로젝트 유형",
    options: [
      { value: "all", label: "전체" },
      { value: "design", label: "디자인 시스템" },
      { value: "work", label: "업무 시스템" },
      { value: "ai", label: "AI·상담" },
      { value: "education", label: "교육" },
      { value: "commerce", label: "커머스" },
      { value: "brand", label: "브랜드·기업" },
      { value: "community", label: "커뮤니티" },
      { value: "other", label: "기타" },
      { value: "professional", label: "실무 프로젝트" },
      { value: "team", label: "팀 프로젝트" },
    ],
    value: "all",
    onChange: () => {},
  },
} satisfies Meta<typeof TabFilter>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Interactive: Story = {
  render: function Render(args) {
    const [value, setValue] = useState(args.value);
    return <TabFilter {...args} value={value} onChange={setValue} />;
  },
};
export const NarrowContainer: Story = {
  decorators: [
    (Story) => (
      <div style={{ width: "23.4375rem", maxWidth: "100%" }}>
        <Story />
      </div>
    ),
  ],
  play: async ({ canvas }) => {
    const group = canvas.getByRole("group", { name: "프로젝트 유형" });
    await expect(group.scrollWidth).toBeLessThanOrEqual(group.clientWidth);
  },
};
