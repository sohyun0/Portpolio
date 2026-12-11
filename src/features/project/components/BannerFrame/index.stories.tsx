import { BannerCard } from "../BannerCard";
import { BannerFrame } from ".";

import type { Meta, StoryObj } from "@storybook/nextjs-vite";
const meta = {
  title: "Subpage/BannerFrame",
  component: BannerFrame,
  args: {
    banner: (
      <BannerCard
        cover
        name="ClassCloud"
        title="온라인 교육 플랫폼"
        description="강의를 고르고, 배우고, 평가받는 곳"
      />
    ),
    children: <div>이미지 영역</div>,
  },
} satisfies Meta<typeof BannerFrame>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
