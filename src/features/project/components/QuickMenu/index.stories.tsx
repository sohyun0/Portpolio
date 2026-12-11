import { QuickMenu } from ".";

import type { Meta, StoryObj } from "@storybook/nextjs-vite";
const meta = {
  title: "Subpage/QuickMenu",
  component: QuickMenu,
  args: {
    items: [
      { href: "#background", number: "01", label: "배경과 역할" },
      { href: "#process", number: "02", label: "과정과 판단" },
      { href: "#result", number: "03", label: "성과와 활용" },
    ],
    currentHref: "#background",
  },
} satisfies Meta<typeof QuickMenu>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
