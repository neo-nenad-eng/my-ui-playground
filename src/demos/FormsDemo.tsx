import { useState } from 'react'
import { Button } from '../stories/Button'
import { Card } from '../stories/Card'
import { Input } from '../stories/Input'
import { Checkbox } from '../stories/Checkbox'
import { Section, Label, MailIcon } from './shared'

export function FormsDemo() {
  const [agreed, setAgreed] = useState(false)

  return (
    <Section title="Forms" description="Composed layouts with all components working together.">
      <div className="space-y-10">

        {/* Settings panel */}
        <div>
          <Label>Settings panel — sidebar on desktop</Label>
          <Card>
            <div className="flex flex-col gap-6 md:flex-row md:gap-10">
              <nav className="flex gap-1 overflow-x-auto border-b border-gray-200 pb-3 md:w-48 md:shrink-0 md:flex-col md:border-b-0 md:border-r md:pr-6">
                {['Profile', 'Password', 'Notifications', 'Billing'].map((item, i) => (
                  <button key={item} className={`whitespace-nowrap rounded-lg px-3 py-2 text-left text-sm transition ${i === 0 ? 'bg-gray-100 font-medium text-gray-900' : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'}`}>
                    {item}
                  </button>
                ))}
              </nav>
              <div className="flex-1 space-y-6">
                <div>
                  <h3 className="text-base font-semibold text-gray-900">Profile</h3>
                  <p className="mt-1 text-sm text-gray-500">Update your personal information.</p>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Input label="First name" placeholder="Jane" />
                  <Input label="Last name" placeholder="Doe" />
                  <Input label="Email" placeholder="jane@example.com" className="sm:col-span-2" />
                </div>
                <div className="space-y-4">
                  <h4 className="text-sm font-medium text-gray-700">Notifications</h4>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <Checkbox label="Product updates" description="New features." defaultChecked />
                    <Checkbox label="Security alerts" description="Account notifications." defaultChecked />
                    <Checkbox label="Marketing" description="Tips and promotions." />
                    <Checkbox label="Newsletter" description="Weekly digest." />
                  </div>
                </div>
                <div className="flex flex-col-reverse gap-2 border-t border-gray-200 pt-6 sm:flex-row sm:justify-end sm:gap-3">
                  <Button variant="ghost" className="w-full sm:w-auto">Cancel</Button>
                  <Button className="w-full sm:w-auto">Save changes</Button>
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Sign-in */}
        <div>
          <Label>Sign-in — gradient accent</Label>
          <div className="mx-auto w-full max-w-sm">
            <Card variant="elevated" padding="lg">
              <div className="space-y-6">
                <div className="text-center">
                  <div className="mx-auto mb-4 flex size-12 items-center justify-center rounded-2xl bg-linear-to-br from-violet-600 to-indigo-600 text-lg font-bold text-white shadow-lg shadow-indigo-500/25">
                    UI
                  </div>
                  <h2 className="text-lg font-semibold tracking-tight text-gray-900 sm:text-xl">Welcome back</h2>
                  <p className="mt-1 text-sm text-gray-500">Sign in to your account</p>
                </div>
                <div className="space-y-4">
                  <Input label="Email" placeholder="you@example.com" type="email" icon={<MailIcon />} />
                  <Input label="Password" placeholder="••••••••" type="password" />
                </div>
                <div className="flex items-center justify-between">
                  <Checkbox label="Remember me" size="sm" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} />
                  <button className="text-xs font-medium text-gray-500 transition hover:text-gray-900">Forgot password?</button>
                </div>
                <Button variant="gradient" className="w-full">Sign in</Button>
                <div className="flex items-center gap-3">
                  <div className="h-px flex-1 bg-gray-200" />
                  <span className="text-xs text-gray-400">or</span>
                  <div className="h-px flex-1 bg-gray-200" />
                </div>
                <Button variant="outline" className="w-full">Continue with Google</Button>
                <p className="text-center text-xs text-gray-400">
                  Don't have an account?{' '}
                  <button className="font-medium text-gray-900 hover:underline">Sign up</button>
                </p>
              </div>
            </Card>
          </div>
        </div>

        {/* Pricing */}
        <div>
          <Label>Pricing — gradient highlight on featured tier</Label>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { plan: 'Starter', price: '$0', desc: 'For personal projects', features: ['1 project', '100 requests/day', 'Community support'], cta: 'outline' as const, featured: false },
              { plan: 'Pro', price: '$29', desc: 'For growing teams', features: ['Unlimited projects', '10k requests/day', 'Priority support', 'Analytics'], cta: 'gradient' as const, featured: true },
              { plan: 'Enterprise', price: '$99', desc: 'For large organizations', features: ['Everything in Pro', 'Unlimited requests', 'Dedicated support', 'SLA guarantee', 'Custom integrations'], cta: 'outline' as const, featured: false },
            ].map((tier) => (
              <Card
                key={tier.plan}
                variant={tier.featured ? 'elevated' : 'default'}
                className={tier.featured ? 'ring-2 ring-indigo-500' : ''}
              >
                {tier.featured && (
                  <span className="mb-4 inline-block rounded-full bg-linear-to-r from-violet-600 to-indigo-600 px-3 py-0.5 text-[11px] font-semibold text-white shadow-sm">
                    Most popular
                  </span>
                )}
                <h3 className="text-base font-semibold text-gray-900">{tier.plan}</h3>
                <p className="mt-1 text-sm text-gray-500">{tier.desc}</p>
                <p className="mt-4">
                  <span className="text-3xl font-bold tracking-tight text-gray-900">{tier.price}</span>
                  <span className="text-sm text-gray-500">/mo</span>
                </p>
                <ul className="mt-5 space-y-2">
                  {tier.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-gray-600">
                      <svg className={`size-4 shrink-0 ${tier.featured ? 'text-indigo-500' : 'text-emerald-500'}`} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clipRule="evenodd" />
                      </svg>
                      {f}
                    </li>
                  ))}
                </ul>
                <Button variant={tier.cta} className="mt-6 w-full">
                  {tier.plan === 'Enterprise' ? 'Contact sales' : 'Get started'}
                </Button>
              </Card>
            ))}
          </div>
        </div>

      </div>
    </Section>
  )
}
