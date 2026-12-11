import { useState } from "react";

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
