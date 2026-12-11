import { Caption } from ".";

import type { Meta, StoryObj } from "@storybook/nextjs-vite";
const meta = {
  title: "Subpage/Caption",
  component: Caption,
  args: {
    title: "공통 UI 재사용과 프로젝트별 구현",
    children:
      "선택한 타입의 공통 스타일과 컴포넌트를 시안에 맞게 조정하고, 서비스에 필요한 UI는 별도로 구현했습니다.",
  },
} satisfies Meta<typeof Caption>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
