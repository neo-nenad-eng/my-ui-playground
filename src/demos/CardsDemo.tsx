import { Card } from '../stories/Card'
import { Section, Label } from './shared'

export function CardsDemo() {
  return (
    <Section title="Cards" description="Four variants in responsive grid layouts.">
      <div className="space-y-8">
        <div>
          <Label>Stats — 1 → 2 → 3 columns</Label>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <Card variant="elevated" title="Analytics" description="Page views & engagement.">
              <div>
                <span className="text-2xl font-bold tracking-tight text-gray-900">12.4k</span>
                <span className="ml-2 text-xs font-medium text-emerald-600">+14%</span>
              </div>
            </Card>
            <Card variant="elevated" title="Revenue" description="Monthly recurring revenue.">
              <div>
                <span className="text-2xl font-bold tracking-tight text-gray-900">$48.2k</span>
                <span className="ml-2 text-xs font-medium text-emerald-600">+8.1%</span>
              </div>
            </Card>
            <Card variant="elevated" title="Users" description="Active in last 30 days.">
              <div>
                <span className="text-2xl font-bold tracking-tight text-gray-900">3,842</span>
                <span className="ml-2 text-xs font-medium text-red-500">-2.3%</span>
              </div>
            </Card>
          </div>
        </div>

        <div>
          <Label>Gradient cards</Label>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-2xl bg-linear-to-br from-violet-600 to-indigo-700 p-6 text-white shadow-xl shadow-indigo-600/20">
              <p className="text-sm font-medium text-white/70">Total revenue</p>
              <p className="mt-1 text-3xl font-bold tracking-tight">$142k</p>
              <p className="mt-3 text-xs text-white/60">+22% from last month</p>
            </div>
            <div className="rounded-2xl bg-linear-to-br from-pink-500 to-rose-600 p-6 text-white shadow-xl shadow-rose-600/20">
              <p className="text-sm font-medium text-white/70">New signups</p>
              <p className="mt-1 text-3xl font-bold tracking-tight">1,284</p>
              <p className="mt-3 text-xs text-white/60">+18% from last week</p>
            </div>
            <div className="rounded-2xl bg-linear-to-br from-emerald-500 to-cyan-600 p-6 text-white shadow-xl shadow-cyan-600/20 sm:col-span-2 lg:col-span-1">
              <p className="text-sm font-medium text-white/70">Uptime</p>
              <p className="mt-1 text-3xl font-bold tracking-tight">99.98%</p>
              <p className="mt-3 text-xs text-white/60">Last 90 days</p>
            </div>
          </div>
        </div>

        <div>
          <Label>Image card with gradient overlay</Label>
          <Card variant="elevated" padding="none">
            <div className="relative h-48 bg-linear-to-br from-sky-400 via-blue-500 to-indigo-600 sm:h-64">
              <div className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                <h3 className="text-lg font-bold sm:text-xl">Gradient overlay</h3>
                <p className="mt-1 text-sm text-white/80">Dark overlay on gradient for readable text over images.</p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </Section>
  )
}
