import { ProjectInformation } from ".";

import type { Meta, StoryObj } from "@storybook/nextjs-vite";
const meta = {
  title: "Subpage/ProjectInformation",
  component: ProjectInformation,
  args: { label: "기간", children: "2023.07 ~ 2023.09 (최초구축)" },
  decorators: [
    (Story) => (
      <dl>
        <Story />
      </dl>
    ),
  ],
} satisfies Meta<typeof ProjectInformation>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Block: Story = {};
export const Inline: Story = { args: { display: "inline" } };
