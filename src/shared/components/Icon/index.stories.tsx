import { Icon } from ".";

import type { IconName } from ".";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";

const names: IconName[] = [
  "arrow-down",
  "arrow-left",
  "arrow-right",
  "arrow-up",
  "arrow-up-right",
  "chevron-left",
  "chevron-right",
  "boxes",
  "coding",
  "layers",
  "mail",
  "panels-top-left",
  "search",
  "github",
];
const meta = {
  title: "공통/Icon",
  component: Icon,
  args: { name: "arrow-right" },
} satisfies Meta<typeof Icon>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Small: Story = { args: { size: "sm" } };
export const Gallery: Story = {
  render: () => (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "1.5rem" }}>
      {names.map((name) => (
        <div
          key={name}
          style={{ display: "grid", justifyItems: "center", gap: "0.5rem" }}
        >
          <Icon name={name} />
          <small>{name}</small>
        </div>
      ))}
    </div>
  ),
};
