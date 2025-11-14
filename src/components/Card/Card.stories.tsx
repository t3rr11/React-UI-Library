import type { Meta, StoryObj } from '@storybook/react'
import { Card } from './Card'

const meta = {
  title: 'Components/Card',
  component: Card,
  parameters: {
    layout: 'padded',
  },
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'bordered', 'elevated'],
      description: 'The visual style variant of the card',
    },
    title: {
      control: 'text',
      description: 'The card title',
    },
    description: {
      control: 'text',
      description: 'The card description',
    },
  },
} satisfies Meta<typeof Card>

export default meta
type Story = StoryObj<typeof meta>

export const Primary: Story = {
  args: {
    title: 'Card Title',
    description: 'This is a description of the card content.',
    children: <p>This is the main content of the card.</p>,
  },
}

export const Default: Story = {
  args: {
    title: 'Card Title',
    description: 'This is a description of the card content.',
    children: <p>This is the main content of the card.</p>,
  },
}

export const TitleOnly: Story = {
  args: {
    title: 'Card with Title Only',
  },
}

export const WithDescription: Story = {
  args: {
    title: 'Card Title',
    description: 'A card with title and description but no children content.',
  },
}

export const ChildrenOnly: Story = {
  args: {
    children: (
      <div>
        <p className="mb-2">This card has only children content.</p>
        <p>No title or description.</p>
      </div>
    ),
  },
}

export const Bordered: Story = {
  args: {
    title: 'Bordered Card',
    description: 'This card has a border variant.',
    variant: 'bordered',
    children: <p>Card content goes here.</p>,
  },
}

export const Elevated: Story = {
  args: {
    title: 'Elevated Card',
    description: 'This card has an elevated shadow variant.',
    variant: 'elevated',
    children: <p>Card content with shadow effect.</p>,
  },
}

export const MultipleCards: Story = {
  render: () => (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <Card title="Feature 1" description="Description for feature 1" variant="default">
        <p>Learn more about this amazing feature.</p>
      </Card>
      <Card title="Feature 2" description="Description for feature 2" variant="bordered">
        <p>Discover what makes this special.</p>
      </Card>
      <Card title="Feature 3" description="Description for feature 3" variant="elevated">
        <p>Explore the possibilities.</p>
      </Card>
    </div>
  ),
}

export const RichContent: Story = {
  args: {
    title: 'Rich Content Card',
    description: 'Cards can contain any React content.',
    variant: 'elevated',
    children: (
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <span className="inline-block w-3 h-3 bg-green-500 rounded-full"></span>
          <span className="text-sm">Active</span>
        </div>
        <div className="border-t border-gray-200 pt-3">
          <ul className="list-disc list-inside space-y-1 text-sm">
            <li>Feature one</li>
            <li>Feature two</li>
            <li>Feature three</li>
          </ul>
        </div>
      </div>
    ),
  },
}
