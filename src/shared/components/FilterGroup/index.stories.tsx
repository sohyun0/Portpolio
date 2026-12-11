import { useState } from "react";

import { expect, userEvent } from "storybook/test";

import { FilterGroup } from ".";

import type { Meta, StoryObj } from "@storybook/nextjs-vite";

const meta = {
  title: "공통/FilterGroup",
  component: FilterGroup,
  args: {
    label: "프로젝트 유형",
    options: [
      { value: "all", label: "전체" },
      { value: "design", label: "디자인 시스템" },
      { value: "work", label: "업무 시스템" },
    ],
    value: "all",
    onChange: () => {},
  },
} satisfies Meta<typeof FilterGroup>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const LongLabels: Story = {
  args: {
    options: [
      {
        value: "long",
        label:
          "아주긴프로젝트분류이름과긴영문이름LongProjectCategoryNameWithoutSpaces",
      },
    ],
    value: "long",
  },
  decorators: [
    (Story) => (
      <div style={{ width: "12.5rem", maxWidth: "100%" }}>
        <Story />
      </div>
    ),
  ],
};
export const Interactive: Story = {
  render: function Render(args) {
    const [value, setValue] = useState(args.value);
    return <FilterGroup {...args} value={value} onChange={setValue} />;
  },
  play: async ({ canvas }) => {
    const all = canvas.getByRole("button", { name: "전체" });
    const design = canvas.getByRole("button", { name: "디자인 시스템" });
    await expect(all).toHaveAttribute("aria-pressed", "true");
    await userEvent.click(design);
    await expect(design).toHaveAttribute("aria-pressed", "true");
    await expect(all).toHaveAttribute("aria-pressed", "false");
  },
};
