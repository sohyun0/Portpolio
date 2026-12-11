import { TabSearch } from ".";

import type { Meta, StoryObj } from "@storybook/nextjs-vite";

const meta = {
  title: "공통/TabSearch",
  component: TabSearch,
  args: {
    count: 32,
    searchLabel: "프로젝트 검색",
    searchProps: { placeholder: "검색어를 입력해 주세요" },
    onSubmit: (event) => event.preventDefault(),
  },
} satisfies Meta<typeof TabSearch>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
