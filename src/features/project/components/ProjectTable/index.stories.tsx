import { ProjectTable } from ".";

import type { Meta, StoryObj } from "@storybook/nextjs-vite";
const meta = {
  title: "Subpage/ProjectTable",
  component: ProjectTable,
  args: {
    caption: "프로젝트 정보",
    headers: ["항목", "내용"],
    rows: [
      { id: "role", label: "역할", cells: ["퍼블리싱"] },
      { id: "tech", label: "기술", cells: ["HTML · CSS · JavaScript"] },
    ],
  },
} satisfies Meta<typeof ProjectTable>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const ThreeColumns: Story = {
  args: {
    headers: ["항목", "구축", "운영"],
    rows: [{ id: "role", label: "역할", cells: ["화면 구현", "공통 UI 관리"] }],
  },
};
export const Compact: Story = { args: { size: "sm" } };
export const WithoutHeader: Story = { args: { headers: undefined } };
export const WithoutLines: Story = { args: { line: false } };
