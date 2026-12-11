import { useState } from "react";

import { Filter } from ".";

import type { Meta, StoryObj } from "@storybook/nextjs-vite";

const meta = {
  title: "공통/Filter",
  component: Filter,
  args: { children: "디자인 시스템" },
} satisfies Meta<typeof Filter>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Selected: Story = { args: { selected: true } };
export const Toggle: Story = {
  render: function Render() {
    const [selected, setSelected] = useState(false);
    return (
      <Filter selected={selected} onClick={() => setSelected(!selected)}>
        디자인 시스템
      </Filter>
    );
  },
};
