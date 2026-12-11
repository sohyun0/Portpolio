import { ContactLink } from ".";

import type { Meta, StoryObj } from "@storybook/nextjs-vite";

const meta = {
  title: "공통/ContactLink",
  component: ContactLink,
  args: {
    kind: "email",
    href: "mailto:hello@example.com",
    children: "hello@example.com",
  },
} satisfies Meta<typeof ContactLink>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Email: Story = {};
export const Github: Story = {
  args: {
    kind: "github",
    href: "https://github.com/example",
    children: "github.com/example",
  },
};
export const Label: Story = {
  args: { variant: "label" },
  decorators: [
    (Story) => (
      <div style={{ background: "#171e1e", padding: "1rem" }}>
        <Story />
      </div>
    ),
  ],
};
