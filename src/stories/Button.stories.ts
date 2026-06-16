import type { Meta, StoryObj } from '@storybook/react'
import { Button } from './Button'

const meta = {
  title: 'Components/Button',
  component: Button,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['primary', 'secondary', 'ghost', 'danger', 'outline', 'gradient'],
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
    },
  },
} satisfies Meta<typeof Button>

export default meta
type Story = StoryObj<typeof meta>

export const Primary: Story = {
  args: { children: 'Click me', variant: 'primary' },
}

export const Secondary: Story = {
  args: { children: 'Cancel', variant: 'secondary' },
}

export const Ghost: Story = {
  args: { children: 'Skip for now', variant: 'ghost' },
}

export const Danger: Story = {
  args: { children: 'Delete account', variant: 'danger' },
}

export const Outline: Story = {
  args: { children: 'Learn more', variant: 'outline' },
}

export const Gradient: Story = {
  args: { children: 'Get started', variant: 'gradient' },
}

export const Small: Story = {
  args: { children: 'Small', size: 'sm' },
}

export const Large: Story = {
  args: { children: 'Get started', size: 'lg' },
}

export const Disabled: Story = {
  args: { children: 'Unavailable', disabled: true },
}
