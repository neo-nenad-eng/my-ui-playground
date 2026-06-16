import type { Meta, StoryObj } from '@storybook/react'
import { Checkbox } from './Checkbox'

const meta = {
  title: 'Components/Checkbox',
  component: Checkbox,
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: 'select',
      options: ['sm', 'md'],
    },
  },
} satisfies Meta<typeof Checkbox>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    label: 'Accept terms and conditions',
  },
}

export const WithDescription: Story = {
  args: {
    label: 'Marketing emails',
    description: 'Receive occasional updates about new features and tips.',
  },
}

export const Checked: Story = {
  args: {
    label: 'Enable notifications',
    defaultChecked: true,
  },
}

export const Small: Story = {
  args: {
    label: 'Remember me',
    size: 'sm',
  },
}

export const Disabled: Story = {
  args: {
    label: 'Cannot change this',
    disabled: true,
    defaultChecked: true,
  },
}
