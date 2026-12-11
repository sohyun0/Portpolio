import { Footer } from ".";

import type { Meta, StoryObj } from "@storybook/nextjs-vite";
const meta = {
  title: "Layout/Footer",
  component: Footer,
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof Footer>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Main: Story = { args: { variant: "main" } };
export const Content: Story = {
  args: {
    variant: "content",
    nextTitle: "ClassCloud",
    nextHref: "/projects/classcloud",
    listHref: "/#project",
  },
};
