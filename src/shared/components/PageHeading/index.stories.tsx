import { expect } from "storybook/test";

import PageHeading from "./index";

import type { Meta, StoryObj } from "@storybook/nextjs-vite";

const meta = {
  title: "공통/PageHeading",
  component: PageHeading,
} satisfies Meta<typeof PageHeading>;
export default meta;

export const Default: StoryObj<typeof meta> = {
  args: { title: "프로젝트 홈" },
  play: async ({ canvas, args }) => {
    await expect(
      canvas.getByRole("heading", { level: 1, name: args.title }),
    ).toBeVisible();
  },
};
