import { ProjectInformationSection } from ".";

import type { Meta, StoryObj } from "@storybook/nextjs-vite";
const meta = {
  title: "Subpage/ProjectInformationSection",
  component: ProjectInformationSection,
  args: {
    items: [
      { label: "기간", value: "2023.07 ~ 09" },
      { label: "프로젝트 인원", value: "퍼블리셔 1 · 디자인 2" },
      { label: "사용 기술", value: "HTML · SCSS · JavaScript" },
      { label: "퍼블리싱 기여도", value: "100%" },
    ],
  },
} satisfies Meta<typeof ProjectInformationSection>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Columns: Story = {};
export const Row: Story = { args: { align: "row" } };
