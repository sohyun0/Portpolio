import { Breadcrumb } from ".";

import type { Meta, StoryObj } from "@storybook/nextjs-vite";
const meta = {
  title: "Subpage/Breadcrumb",
  component: Breadcrumb,
  args: { href: "/#project" },
} satisfies Meta<typeof Breadcrumb>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
