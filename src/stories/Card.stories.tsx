import type { Meta, StoryObj } from '@storybook/react'
import { Card } from './Card'
import { Button } from './Button'
import { Input } from './Input'
import { Checkbox } from './Checkbox'

const meta = {
  title: 'Components/Card',
  component: Card,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'outlined', 'elevated', 'filled'],
    },
    padding: {
      control: 'select',
      options: ['none', 'sm', 'md', 'lg'],
    },
  },
  decorators: [
    (Story) => (
      <div className="max-w-md">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Card>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    title: 'Project settings',
    description: 'Manage your project configuration and team access.',
    children: (
      <div className="flex gap-2">
        <Button size="sm">Save changes</Button>
        <Button size="sm" variant="ghost">Cancel</Button>
      </div>
    ),
  },
}

export const Outlined: Story = {
  args: {
    title: 'Usage this month',
    description: 'You have used 80% of your plan limit.',
    variant: 'outlined',
    children: (
      <div>
        <div className="mb-3 h-2 w-full overflow-hidden rounded-full bg-gray-100">
          <div className="h-full w-4/5 rounded-full bg-gray-900" />
        </div>
        <p className="text-xs text-gray-500">8,000 / 10,000 requests</p>
      </div>
    ),
  },
}

export const Elevated: Story = {
  args: {
    title: 'Upgrade to Pro',
    description: 'Unlock advanced features, priority support, and more.',
    variant: 'elevated',
    children: (
      <Button size="sm">Upgrade now</Button>
    ),
  },
}

export const Filled: Story = {
  args: {
    variant: 'filled',
    title: 'Quick tip',
    description: 'You can press ⌘K to open the command palette from anywhere.',
  },
}

export const SignInForm: Story = {
  name: 'Sign-in form',
  args: {
    variant: 'elevated',
    padding: 'lg',
    children: (
      <div className="space-y-5">
        <div className="text-center">
          <h2 className="text-xl font-semibold tracking-tight text-gray-900">Welcome back</h2>
          <p className="mt-1 text-sm text-gray-500">Sign in to your account to continue</p>
        </div>
        <div className="space-y-4">
          <Input label="Email" placeholder="you@example.com" />
          <Input label="Password" type="password" placeholder="••••••••" />
        </div>
        <div className="flex items-center justify-between">
          <Checkbox label="Remember me" size="sm" />
          <button className="text-xs font-medium text-gray-500 hover:text-gray-900 transition">
            Forgot password?
          </button>
        </div>
        <Button className="w-full">Sign in</Button>
        <p className="text-center text-xs text-gray-400">
          Don't have an account?{' '}
          <button className="font-medium text-gray-900 hover:underline">Sign up</button>
        </p>
      </div>
    ),
  },
}

export const UserProfile: Story = {
  name: 'User profile',
  args: {
    children: (
      <div className="flex items-center gap-4">
        <div className="flex size-11 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-indigo-600 text-sm font-semibold text-white shadow-sm">
          JD
        </div>
        <div className="flex-1">
          <p className="text-sm font-medium text-gray-900">Jane Doe</p>
          <p className="text-xs text-gray-500">jane@example.com</p>
        </div>
        <Button variant="ghost" size="sm">Edit</Button>
      </div>
    ),
  },
}

export const NoPadding: Story = {
  name: 'Image card',
  args: {
    variant: 'elevated',
    padding: 'none',
    children: (
      <div>
        <div className="h-40 bg-gradient-to-br from-sky-400 to-blue-600" />
        <div className="p-5">
          <h3 className="text-sm font-semibold text-gray-900">Mountain sunrise</h3>
          <p className="mt-1 text-xs text-gray-500">Captured at 5,200m above sea level</p>
        </div>
      </div>
    ),
  },
}
