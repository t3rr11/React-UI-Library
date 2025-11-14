import type { Meta, StoryObj } from '@storybook/react'
import { Header } from './Header'

const meta = {
  title: 'Components/Header',
  component: Header,
  parameters: {
    layout: 'fullscreen',
  },
  argTypes: {
    title: {
      control: 'text',
      description: 'The application title',
    },
    user: {
      control: 'object',
      description: 'User object with name property',
    },
    onLogin: {
      action: 'login clicked',
      description: 'Login button click handler',
    },
    onLogout: {
      action: 'logout clicked',
      description: 'Logout button click handler',
    },
    onCreateAccount: {
      action: 'create account clicked',
      description: 'Sign up button click handler',
    },
  },
} satisfies Meta<typeof Header>

export default meta
type Story = StoryObj<typeof meta>

export const Primary: Story = {
  args: {
    title: 'My App',
  },
}

export const LoggedOut: Story = {
  args: {
    title: 'My App',
  },
}

export const LoggedIn: Story = {
  args: {
    title: 'My App',
    user: {
      name: 'Jane Doe',
    },
  },
}
