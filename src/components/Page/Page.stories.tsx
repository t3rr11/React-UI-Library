import type { Meta, StoryObj } from "@storybook/react";
import { Page } from "./Page";

const meta = {
  title: "Components/Page",
  component: Page,
  parameters: {
    layout: "fullscreen",
  },
  argTypes: {
    user: {
      control: "object",
      description: "User object with name property",
    },
    onLogin: {
      action: "login clicked",
      description: "Login button click handler",
    },
    onLogout: {
      action: "logout clicked",
      description: "Logout button click handler",
    },
    onCreateAccount: {
      action: "create account clicked",
      description: "Sign up button click handler",
    },
  },
} satisfies Meta<typeof Page>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {};

export const LoggedOut: Story = {};

export const LoggedIn: Story = {
  args: {
    user: {
      name: "Jane Doe",
    },
  },
};
