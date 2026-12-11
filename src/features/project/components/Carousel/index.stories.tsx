import { expect, userEvent } from "storybook/test";

import { Carousel } from ".";

import type { Meta, StoryObj } from "@storybook/nextjs-vite";
const meta = {
  title: "Subpage/Carousel",
  component: Carousel,
  args: {
    label: "프로젝트 화면",
    slides: [
      { id: "one", content: <p>첫 번째 화면</p> },
      { id: "two", content: <p>두 번째 화면</p> },
      { id: "three", content: <p>세 번째 화면</p> },
      { id: "four", content: <p>네 번째 화면</p> },
    ],
  },
  decorators: [
    (Story) => (
      <div style={{ width: "22.125rem", maxWidth: "100%" }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Carousel>;
export default meta;
export const Default: StoryObj<typeof meta> = {
  play: async ({ canvas }) => {
    await userEvent.click(
      canvas.getByRole("button", { name: "다음 슬라이드" }),
    );
    await expect(canvas.getByText("두 번째 화면")).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: "4번 슬라이드" }));
    await expect(canvas.getByText("네 번째 화면")).toBeVisible();
    await userEvent.click(
      canvas.getByRole("button", { name: "다음 슬라이드" }),
    );
    await expect(canvas.getByText("첫 번째 화면")).toBeVisible();
  },
};
