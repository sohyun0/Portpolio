import { useArgs } from "storybook/preview-api";

import { CarouselControl } from ".";

import type { Meta, StoryObj } from "@storybook/nextjs-vite";
const meta = {
  title: "Subpage/CarouselControl",
  component: CarouselControl,
  args: { index: 0, total: 4, onSelect: () => {} },
  render: function Render(args) {
    const [, updateArgs] = useArgs();
    return (
      <CarouselControl {...args} onSelect={(index) => updateArgs({ index })} />
    );
  },
} satisfies Meta<typeof CarouselControl>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
