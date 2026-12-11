import { Counter } from ".";

import type { Meta, StoryObj } from "@storybook/nextjs-vite";

const meta = {
  title: "공통/Counter",
  component: Counter,
  args: { current: 16, total: 32 },
} satisfies Meta<typeof Counter>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
