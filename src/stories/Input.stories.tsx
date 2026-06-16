import type { Meta, StoryObj } from '@storybook/react'
import { Input } from './Input'

const SearchIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="size-4">
    <path fillRule="evenodd" d="M9 3.5a5.5 5.5 0 100 11 5.5 5.5 0 000-11zM2 9a7 7 0 1112.452 4.391l3.328 3.329a.75.75 0 11-1.06 1.06l-3.329-3.328A7 7 0 012 9z" clipRule="evenodd" />
  </svg>
)

const MailIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="size-4">
    <path d="M3 4a2 2 0 00-2 2v1.161l8.441 4.221a1.25 1.25 0 001.118 0L19 7.162V6a2 2 0 00-2-2H3z" />
    <path d="M19 8.839l-7.77 3.885a2.75 2.75 0 01-2.46 0L1 8.839V14a2 2 0 002 2h14a2 2 0 002-2V8.839z" />
  </svg>
)

const meta = {
  title: 'Components/Input',
  component: Input,
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
    },
  },
  decorators: [
    (Story) => (
      <div className="max-w-xs">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Input>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    label: 'Email',
    placeholder: 'you@example.com',
  },
}

export const WithHint: Story = {
  args: {
    label: 'Username',
    placeholder: 'janedoe',
    hint: 'Only lowercase letters and numbers.',
  },
}

export const WithError: Story = {
  args: {
    label: 'Password',
    type: 'password',
    value: 'abc',
    error: 'Password must be at least 8 characters.',
  },
}

export const WithIcon: Story = {
  name: 'With icon',
  args: {
    placeholder: 'Search...',
    icon: <SearchIcon />,
  },
}

export const EmailWithIcon: Story = {
  name: 'Email with icon',
  args: {
    label: 'Email address',
    placeholder: 'you@example.com',
    icon: <MailIcon />,
  },
}

export const Small: Story = {
  args: {
    label: 'Coupon code',
    placeholder: 'SAVE20',
    size: 'sm',
  },
}

export const Large: Story = {
  args: {
    label: 'Full name',
    placeholder: 'Jane Doe',
    size: 'lg',
  },
}

export const Disabled: Story = {
  args: {
    label: 'Locked field',
    value: 'Cannot edit this',
    disabled: true,
  },
}
