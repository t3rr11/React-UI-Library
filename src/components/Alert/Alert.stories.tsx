import type { Meta, StoryObj } from '@storybook/react'
import { Alert } from './Alert'

const meta = {
  title: 'Components/Alert',
  component: Alert,
  parameters: {
    layout: 'padded',
  },
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'success', 'info', 'warning', 'error'],
      description: 'The visual style variant of the alert',
    },
    title: {
      control: 'text',
      description: 'Optional title for the alert',
    },
  },
} satisfies Meta<typeof Alert>

export default meta
type Story = StoryObj<typeof meta>

export const Primary: Story = {
  args: {
    variant: 'info',
    title: 'Info',
    children: 'This is an informational alert message.',
  },
}

export const Default: Story = {
  args: {
    variant: 'default',
    title: 'Notice',
    children: 'This is a default alert message.',
  },
}

export const Success: Story = {
  args: {
    variant: 'success',
    title: 'Success',
    children: 'Your changes have been saved successfully.',
  },
}

export const Info: Story = {
  args: {
    variant: 'info',
    title: 'Info',
    children: 'You have new notifications waiting.',
  },
}

export const Warning: Story = {
  args: {
    variant: 'warning',
    title: 'Warning',
    children: 'Your session will expire soon.',
  },
}

export const Error: Story = {
  args: {
    variant: 'error',
    title: 'Error',
    children: 'Failed to save changes. Please try again.',
  },
}

export const WithoutTitle: Story = {
  args: {
    variant: 'success',
    children: 'This alert has no title, just the message content.',
  },
}

export const LongContent: Story = {
  args: {
    variant: 'info',
    title: 'Important Information',
    children: (
      <div>
        <p className="mb-2">
          This alert contains longer content with multiple paragraphs to demonstrate
          how the component handles more complex layouts.
        </p>
        <p>
          You can include any React content within an alert, making it flexible
          for various use cases throughout your application.
        </p>
      </div>
    ),
  },
}

export const AllVariants: Story = {
  render: () => (
    <div className="space-y-4">
      <Alert variant="default" title="Default">
        This is a default alert message.
      </Alert>
      <Alert variant="success" title="Success">
        Operation completed successfully.
      </Alert>
      <Alert variant="info" title="Info">
        Here's some information you should know.
      </Alert>
      <Alert variant="warning" title="Warning">
        Please review this warning carefully.
      </Alert>
      <Alert variant="error" title="Error">
        An error occurred while processing your request.
      </Alert>
    </div>
  ),
}
