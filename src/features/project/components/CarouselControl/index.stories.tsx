import { useState } from "react";

import { CarouselControl } from ".";

import type { Meta, StoryObj } from "@storybook/nextjs-vite";
const meta = {
  title: "Subpage/CarouselControl",
  component: CarouselControl,
  args: { index: 0, total: 4, onSelect: () => {} },
  render: function Render(args) {
    const [index, setIndex] = useState(args.index);
    return <CarouselControl {...args} index={index} onSelect={setIndex} />;
  },
} satisfies Meta<typeof CarouselControl>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
