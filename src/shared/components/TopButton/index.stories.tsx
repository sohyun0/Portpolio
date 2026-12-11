import { TopButton } from ".";

import type { Meta, StoryObj } from "@storybook/nextjs-vite";

const meta = { title: "공통/TopButton", component: TopButton } satisfies Meta<
  typeof TopButton
>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
