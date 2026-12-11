import { MockupImage } from "../MockupImage";
import { MockupFrame } from ".";

import type { Meta, StoryObj } from "@storybook/nextjs-vite";
const sample = (
  <MockupImage>
    <div style={{ height: "7.5rem", background: "#dfe7ff" }} />
  </MockupImage>
);
const meta = {
  title: "Subpage/MockupFrame",
  component: MockupFrame,
  args: { children: sample },
} satisfies Meta<typeof MockupFrame>;
export default meta;
type Story = StoryObj<typeof meta>;
export const One: Story = {};
export const Two: Story = {
  args: {
    columns: 2,
    children: (
      <>
        {sample}
        {sample}
      </>
    ),
  },
};
export const Three: Story = {
  args: {
    columns: 3,
    children: (
      <>
        {sample}
        {sample}
        {sample}
      </>
    ),
  },
};
export const ThreeStacked: Story = {
  args: {
    stacked: true,
    children: (
      <>
        {sample}
        {sample}
        {sample}
      </>
    ),
  },
};
export const Four: Story = {
  args: {
    columns: 4,
    children: (
      <>
        {sample}
        {sample}
        {sample}
        {sample}
      </>
    ),
  },
};
export const NoBackground: Story = { args: { background: false } };
