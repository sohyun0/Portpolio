import { ClassCloudPage } from "../ClassCloudPage";
import { EtlandPage } from "../EtlandPage";

import type { Meta, StoryObj } from "@storybook/nextjs-vite";

const meta = {
  title: "Subpage/CaseStudyPage",
  parameters: { layout: "fullscreen" },
} satisfies Meta;

export default meta;

type Story = StoryObj<typeof meta>;

export const ClassCloud: Story = { render: () => <ClassCloudPage /> };
export const Etland: Story = { render: () => <EtlandPage /> };
