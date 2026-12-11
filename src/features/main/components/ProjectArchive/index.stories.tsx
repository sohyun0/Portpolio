import { expect, userEvent, within } from "storybook/test";

import { ProjectArchive } from ".";

import type { Meta, StoryObj } from "@storybook/nextjs-vite";

const meta = {
  title: "Main/ProjectArchive",
  component: ProjectArchive,
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof ProjectArchive>;
export default meta;

type Story = StoryObj<typeof meta>;
export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getAllByRole("article")).toHaveLength(16);
    await userEvent.click(
      canvas.getByRole("button", { name: "프로젝트 더보기" }),
    );
    await expect(canvas.getAllByRole("article")).toHaveLength(33);
    await userEvent.click(canvas.getByRole("checkbox", { name: "교육" }));
    await expect(canvas.getAllByRole("article")).toHaveLength(1);
    const search = canvas.getByRole("searchbox", { name: "프로젝트 검색" });
    await userEvent.type(search, "일치하지않는검색어");
    await expect(canvas.getByText("검색 결과가 없습니다.")).toBeInTheDocument();
    await userEvent.clear(search);
    await expect(canvas.getAllByRole("article")).toHaveLength(1);
  },
};
