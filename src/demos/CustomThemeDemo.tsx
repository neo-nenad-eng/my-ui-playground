import { useState } from 'react'
import { Button } from '../stories/Button'
import { Card } from '../stories/Card'
import { Input } from '../stories/Input'
import { Checkbox } from '../stories/Checkbox'
import { Section, Label, Swatch, MailIcon } from './shared'

export function CustomThemeDemo() {
  const [agreed, setAgreed] = useState(false)

  return (
    <Section title="Custom theme" description="The atomic-tangerine palette applied across every component.">
      <div className="space-y-8">

        {/* Color swatches */}
        <Card>
          <Label>atomic-tangerine palette — defined in @theme</Label>
          <div className="flex flex-wrap gap-2 sm:gap-3">
            {['50', '100', '200', '300', '400', '500', '600', '700', '800', '900', '950'].map((shade) => (
              <Swatch key={shade} className={`bg-atomic-tangerine-${shade}`} label={shade} />
            ))}
          </div>
        </Card>

        {/* Buttons in tangerine */}
        <Card>
          <Label>Buttons — tangerine themed</Label>
          <div className="space-y-6">
            <div className="flex flex-wrap gap-3">
              <button className="inline-flex h-10 items-center justify-center rounded-xl bg-atomic-tangerine-500 px-4 text-sm font-medium text-white shadow-sm transition-all hover:bg-atomic-tangerine-600 active:scale-[0.97]">
                Tangerine primary
              </button>
              <button className="inline-flex h-10 items-center justify-center rounded-xl bg-atomic-tangerine-100 px-4 text-sm font-medium text-atomic-tangerine-700 transition-all hover:bg-atomic-tangerine-200 active:scale-[0.97]">
                Tangerine secondary
              </button>
              <button className="inline-flex h-10 items-center justify-center rounded-xl border-2 border-atomic-tangerine-500 px-4 text-sm font-medium text-atomic-tangerine-600 transition-all hover:bg-atomic-tangerine-500 hover:text-white active:scale-[0.97]">
                Tangerine outline
              </button>
              <button className="inline-flex h-10 items-center justify-center rounded-xl bg-transparent px-4 text-sm font-medium text-atomic-tangerine-600 transition-all hover:bg-atomic-tangerine-50 active:scale-[0.97]">
                Tangerine ghost
              </button>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <button className="inline-flex h-12 items-center justify-center rounded-xl bg-linear-to-r from-atomic-tangerine-500 to-atomic-tangerine-600 px-6 text-base font-medium text-white shadow-lg shadow-atomic-tangerine-500/25 transition-all hover:shadow-xl hover:shadow-atomic-tangerine-500/30 hover:brightness-110 active:scale-[0.97]">
                Tangerine gradient
              </button>
              <Button variant="outline" size="lg">Default outline</Button>
            </div>
          </div>
        </Card>

        {/* Inputs in tangerine */}
        <Card>
          <Label>Inputs — tangerine focus ring & accents</Label>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-atomic-tangerine-800">Email</label>
              <input
                placeholder="you@example.com"
                className="h-10 w-full rounded-xl border border-atomic-tangerine-200 bg-white px-3.5 text-sm text-gray-900 placeholder:text-atomic-tangerine-300 outline-none transition-all hover:border-atomic-tangerine-300 focus:border-atomic-tangerine-500 focus:ring-2 focus:ring-atomic-tangerine-500/20 focus:ring-offset-1"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-atomic-tangerine-800">Password</label>
              <input
                type="password"
                placeholder="••••••••"
                className="h-10 w-full rounded-xl border border-atomic-tangerine-200 bg-white px-3.5 text-sm text-gray-900 placeholder:text-atomic-tangerine-300 outline-none transition-all hover:border-atomic-tangerine-300 focus:border-atomic-tangerine-500 focus:ring-2 focus:ring-atomic-tangerine-500/20 focus:ring-offset-1"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="mb-1.5 block text-sm font-medium text-atomic-tangerine-800">With error</label>
              <input
                value="bad-input"
                readOnly
                className="h-10 w-full rounded-xl border border-atomic-tangerine-400 bg-atomic-tangerine-50 px-3.5 text-sm text-gray-900 outline-none transition-all focus:border-atomic-tangerine-500 focus:ring-2 focus:ring-atomic-tangerine-500/20 focus:ring-offset-1"
              />
              <p className="mt-1.5 text-xs text-atomic-tangerine-600">This field has an error.</p>
            </div>
          </div>
        </Card>

        {/* Checkboxes in tangerine */}
        <Card>
          <Label>Checkboxes — tangerine accent</Label>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="group flex cursor-pointer items-start gap-3 select-none">
              <input type="checkbox" defaultChecked className="mt-0.5 size-4 shrink-0 cursor-pointer rounded border-atomic-tangerine-300 accent-atomic-tangerine-500 transition" />
              <span>
                <span className="text-sm font-medium text-gray-900 transition group-hover:text-atomic-tangerine-700">Order confirmations</span>
                <span className="mt-0.5 block text-xs leading-relaxed text-gray-500">Receive emails when orders are placed.</span>
              </span>
            </label>
            <label className="group flex cursor-pointer items-start gap-3 select-none">
              <input type="checkbox" className="mt-0.5 size-4 shrink-0 cursor-pointer rounded border-atomic-tangerine-300 accent-atomic-tangerine-500 transition" />
              <span>
                <span className="text-sm font-medium text-gray-900 transition group-hover:text-atomic-tangerine-700">Shipping updates</span>
                <span className="mt-0.5 block text-xs leading-relaxed text-gray-500">Track your packages in real time.</span>
              </span>
            </label>
            <label className="group flex cursor-pointer items-start gap-3 select-none">
              <input type="checkbox" defaultChecked className="mt-0.5 size-4 shrink-0 cursor-pointer rounded border-atomic-tangerine-300 accent-atomic-tangerine-500 transition" />
              <span>
                <span className="text-sm font-medium text-gray-900 transition group-hover:text-atomic-tangerine-700">Promotions</span>
                <span className="mt-0.5 block text-xs leading-relaxed text-gray-500">Deals and seasonal offers.</span>
              </span>
            </label>
            <label className="group flex cursor-pointer items-start gap-3 select-none">
              <input type="checkbox" className="mt-0.5 size-4 shrink-0 cursor-pointer rounded border-atomic-tangerine-300 accent-atomic-tangerine-500 transition" />
              <span>
                <span className="text-sm font-medium text-gray-900 transition group-hover:text-atomic-tangerine-700">Newsletter</span>
                <span className="mt-0.5 block text-xs leading-relaxed text-gray-500">Weekly digest of what's new.</span>
              </span>
            </label>
          </div>
        </Card>

        {/* Cards in tangerine */}
        <div>
          <Label>Cards — tangerine variants</Label>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-2xl border border-atomic-tangerine-200 bg-white p-6 transition-all hover:shadow-lg hover:shadow-atomic-tangerine-500/10">
              <p className="text-sm font-medium text-atomic-tangerine-800">Orders</p>
              <p className="mt-1 text-2xl font-bold tracking-tight text-gray-900">1,284</p>
              <p className="mt-2 text-xs text-atomic-tangerine-500">+12% this week</p>
            </div>
            <div className="rounded-2xl bg-linear-to-br from-atomic-tangerine-500 to-atomic-tangerine-600 p-6 text-white shadow-xl shadow-atomic-tangerine-500/25">
              <p className="text-sm font-medium text-white/80">Revenue</p>
              <p className="mt-1 text-2xl font-bold tracking-tight">$38.4k</p>
              <p className="mt-2 text-xs text-white/60">+22% from last month</p>
            </div>
            <div className="rounded-2xl bg-atomic-tangerine-50 p-6 ring-1 ring-atomic-tangerine-100 sm:col-span-2 lg:col-span-1">
              <p className="text-sm font-medium text-atomic-tangerine-800">Tip</p>
              <p className="mt-2 text-sm leading-relaxed text-atomic-tangerine-700">
                Custom colors defined in <code className="rounded bg-atomic-tangerine-100 px-1.5 py-0.5 text-xs font-medium text-atomic-tangerine-800">@theme</code> work with every Tailwind utility automatically.
              </p>
            </div>
          </div>
        </div>

        {/* Composed sign-up form */}
        <div>
          <Label>Composed — tangerine sign-up form</Label>
          <div className="mx-auto w-full max-w-sm">
            <div className="rounded-2xl bg-white p-8 shadow-xl shadow-atomic-tangerine-500/10 ring-1 ring-atomic-tangerine-100">
              <div className="space-y-6">
                <div className="text-center">
                  <div className="mx-auto mb-4 flex size-12 items-center justify-center rounded-2xl bg-linear-to-br from-atomic-tangerine-400 to-atomic-tangerine-600 text-lg font-bold text-white shadow-lg shadow-atomic-tangerine-500/30">
                    🍊
                  </div>
                  <h2 className="text-lg font-semibold tracking-tight text-gray-900">Create account</h2>
                  <p className="mt-1 text-sm text-gray-500">Start your free trial today</p>
                </div>

                <div className="space-y-4">
                  <Input label="Full name" placeholder="Jane Doe" />
                  <Input label="Email" placeholder="you@example.com" icon={<MailIcon />} />
                  <Input label="Password" type="password" placeholder="••••••••" />
                </div>

                <Checkbox
                  label="I agree to the terms"
                  size="sm"
                  checked={agreed}
                  onChange={(e) => setAgreed(e.target.checked)}
                />

                <button className="inline-flex h-10 w-full items-center justify-center rounded-xl bg-linear-to-r from-atomic-tangerine-500 to-atomic-tangerine-600 text-sm font-medium text-white shadow-md shadow-atomic-tangerine-500/25 transition-all hover:shadow-lg hover:shadow-atomic-tangerine-500/30 hover:brightness-110 active:scale-[0.97]">
                  Create account
                </button>

                <div className="flex items-center gap-3">
                  <div className="h-px flex-1 bg-atomic-tangerine-100" />
                  <span className="text-xs text-atomic-tangerine-300">or</span>
                  <div className="h-px flex-1 bg-atomic-tangerine-100" />
                </div>

                <button className="inline-flex h-10 w-full items-center justify-center rounded-xl border-2 border-atomic-tangerine-200 text-sm font-medium text-atomic-tangerine-700 transition-all hover:bg-atomic-tangerine-50 active:scale-[0.97]">
                  Continue with Google
                </button>

                <p className="text-center text-xs text-gray-400">
                  Already have an account?{' '}
                  <button className="font-medium text-atomic-tangerine-600 hover:underline">Sign in</button>
                </p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </Section>
  )
}
