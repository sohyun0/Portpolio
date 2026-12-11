import { Step } from "../Step";
import { DescriptionCard } from ".";

import type { Meta, StoryObj } from "@storybook/nextjs-vite";
const meta = {
  title: "Subpage/DescriptionCard",
  component: DescriptionCard,
  args: {
    eyebrow: "일정을 확보한 프로젝트",
    title: "퍼블리셔가 화면 구현",
    children:
      "고객사 시안에 맞춰 색상·타이포그래피·기본 컴포넌트·레이아웃을 프로젝트마다 신규 구현.",
  },
} satisfies Meta<typeof DescriptionCard>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Small: Story = { args: { size: "sm" } };
export const Steps: Story = {
  args: {
    eyebrow: undefined,
    title: "개발자",
    variant: "steps",
    children: (
      <Step
        number="01"
        title="예제와 상태 확인"
        description="렌더링 예시, 클래스, 옵션 확인"
      />
    ),
  },
};
export const Slot: Story = {
  args: {
    eyebrow: undefined,
    variant: "slot",
    children: <p>교체 가능한 내용</p>,
  },
};
