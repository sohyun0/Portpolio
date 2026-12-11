import { ProjectTitle } from ".";

import type { Meta, StoryObj } from "@storybook/nextjs-vite";
const meta = {
  title: "Subpage/ProjectTitle",
  component: ProjectTitle,
  args: {
    title: "TCK Design System",
    description:
      "일관된 사용자 경험과 효율적인 개발을 위해 디자인 시스템을 구축한 프로젝트입니다.",
  },
} satisfies Meta<typeof ProjectTitle>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
