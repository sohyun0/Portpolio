import { Closing } from ".";

import type { Meta, StoryObj } from "@storybook/nextjs-vite";
const meta = {
  title: "Subpage/Closing",
  component: Closing,
  args: {
    children:
      "공통화할 부분을 고르고, 실제로 가져다 쓸 수 있게 설명하고, 사용 중 드러난 조건까지 다시 조정한 경험.",
  },
} satisfies Meta<typeof Closing>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
