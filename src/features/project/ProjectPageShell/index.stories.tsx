import { ProjectPageShell } from ".";

import type { Meta, StoryObj } from "@storybook/nextjs-vite";

const meta = {
  title: "Subpage/ProjectPageShell",
  component: ProjectPageShell,
  parameters: { layout: "fullscreen" },
  args: {
    intro: <h1>프로젝트 소개</h1>,
    sections: [
      {
        id: "story-background",
        number: "01",
        label: "배경과 역할",
        content: <h2>배경과 역할</h2>,
      },
      {
        id: "story-process",
        number: "02",
        label: "설계와 재사용",
        content: <h2>설계와 재사용</h2>,
      },
    ],
  },
} satisfies Meta<typeof ProjectPageShell>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
