import { AboutItem } from ".";

import type { Meta, StoryObj } from "@storybook/nextjs-vite";
const meta = {
  title: "Main/AboutItem",
  component: AboutItem,
  args: {
    icon: "coding",
    title: "웹 퍼블리싱",
    description: "HTML · CSS · SCSS · JavaScript",
  },
} satisfies Meta<typeof AboutItem>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Publishing: Story = {};
export const Development: Story = {
  args: {
    icon: "panels-top-left",
    title: "UI 개발",
    description: "React · TypeScript · Next.js · Tailwind CSS · React Query",
  },
};
export const Motion: Story = {
  args: {
    icon: "boxes",
    title: "모션과 문서화",
    description: "Motion · GSAP · Storybook",
  },
};
export const Collaboration: Story = {
  args: {
    icon: "layers",
    title: "디자인과 협업",
    description: "Figma · Git · GitHub · Notion",
  },
};
