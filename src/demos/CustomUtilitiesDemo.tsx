import { Card } from '../stories/Card'
import { Section, Label } from './shared'

export function CustomUtilitiesDemo() {
  return (
    <Section title="Custom utilities" description="Custom @utility classes defined in index.css — use them like any Tailwind class.">
      <div className="space-y-8">

        {/* Gradient text utilities */}
        <Card>
          <Label>text-gradient-* — one class instead of 4 properties</Label>
          <div className="space-y-4">
            <p className="text-3xl font-extrabold text-gradient-violet sm:text-4xl">
              text-gradient-violet
            </p>
            <p className="text-3xl font-extrabold text-gradient-tangerine sm:text-4xl">
              text-gradient-tangerine
            </p>
            <p className="text-3xl font-extrabold text-gradient-sunset sm:text-4xl">
              text-gradient-sunset
            </p>
          </div>
          <div className="mt-6 rounded-xl bg-gray-950 p-4">
            <code className="text-xs leading-relaxed text-gray-300">
              <span className="text-pink-400">@utility</span> <span className="text-sky-300">text-gradient-violet</span> {'{'}<br />
              &nbsp;&nbsp;background: linear-gradient(...);<br />
              &nbsp;&nbsp;background-clip: text;<br />
              &nbsp;&nbsp;color: transparent;<br />
              {'}'}
            </code>
          </div>
        </Card>

        {/* Glass utility */}
        <Card>
          <Label>glass — frosted glass effect in one class</Label>
          <div className="relative h-64 overflow-hidden rounded-xl bg-linear-to-br from-violet-500 via-indigo-500 to-sky-500 p-6 sm:h-72">
            <div className="absolute left-8 top-8 size-24 rounded-full bg-white/30" />
            <div className="absolute bottom-6 right-12 size-32 rounded-full bg-pink-400/30" />
            <div className="absolute left-1/3 top-1/4 size-16 rounded-full bg-amber-300/30" />

            <div className="relative mx-auto mt-8 max-w-sm glass rounded-2xl p-6 sm:mt-12">
              <h3 className="text-lg font-semibold text-gray-900">Glassmorphism</h3>
              <p className="mt-2 text-sm text-gray-700">
                A single <code className="rounded bg-white/50 px-1.5 py-0.5 text-xs font-medium">glass</code> class gives you the frosted background, blur, and subtle border.
              </p>
            </div>
          </div>
          <div className="mt-6 rounded-xl bg-gray-950 p-4">
            <code className="text-xs leading-relaxed text-gray-300">
              <span className="text-pink-400">@utility</span> <span className="text-sky-300">glass</span> {'{'}<br />
              &nbsp;&nbsp;background: rgba(255, 255, 255, 0.6);<br />
              &nbsp;&nbsp;backdrop-filter: blur(12px);<br />
              &nbsp;&nbsp;border: 1px solid rgba(255, 255, 255, 0.3);<br />
              {'}'}
            </code>
          </div>
        </Card>

        {/* card-hover utility */}
        <Card>
          <Label>card-hover — lift + shadow on hover</Label>
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              { color: 'bg-violet-500', label: 'Hover me' },
              { color: 'bg-atomic-tangerine-500', label: 'Hover me' },
              { color: 'bg-emerald-500', label: 'Hover me' },
            ].map(({ color, label }) => (
              <div key={color} className={`card-hover flex h-28 cursor-pointer items-center justify-center rounded-2xl text-sm font-bold text-white ${color}`}>
                {label}
              </div>
            ))}
          </div>
          <div className="mt-6 rounded-xl bg-gray-950 p-4">
            <code className="text-xs leading-relaxed text-gray-300">
              <span className="text-pink-400">@utility</span> <span className="text-sky-300">card-hover</span> {'{'}<br />
              &nbsp;&nbsp;transition: all 0.2s ease;<br />
              &nbsp;&nbsp;&:hover {'{'}<br />
              &nbsp;&nbsp;&nbsp;&nbsp;transform: translateY(-2px);<br />
              &nbsp;&nbsp;&nbsp;&nbsp;box-shadow: 0 12px 24px -8px rgba(0,0,0,0.12);<br />
              &nbsp;&nbsp;{'}'}<br />
              {'}'}
            </code>
          </div>
        </Card>

        {/* focus-ring utility */}
        <Card>
          <Label>focus-ring — consistent tangerine focus ring</Label>
          <div className="flex flex-wrap gap-4">
            <button className="focus-ring rounded-xl bg-atomic-tangerine-500 px-4 py-2 text-sm font-medium text-white transition hover:bg-atomic-tangerine-600">
              Tab to me
            </button>
            <input
              placeholder="Tab to me..."
              className="focus-ring h-10 rounded-xl border border-gray-200 bg-white px-3.5 text-sm text-gray-900 outline-none"
            />
            <button className="focus-ring rounded-xl border-2 border-atomic-tangerine-500 px-4 py-2 text-sm font-medium text-atomic-tangerine-600 transition hover:bg-atomic-tangerine-50">
              Tab to me
            </button>
          </div>
          <p className="mt-3 text-xs text-gray-500">Press <kbd className="rounded bg-gray-100 px-1.5 py-0.5 text-xs font-medium text-gray-600">Tab</kbd> to see the focus ring.</p>
          <div className="mt-6 rounded-xl bg-gray-950 p-4">
            <code className="text-xs leading-relaxed text-gray-300">
              <span className="text-pink-400">@utility</span> <span className="text-sky-300">focus-ring</span> {'{'}<br />
              &nbsp;&nbsp;&:focus-visible {'{'}<br />
              &nbsp;&nbsp;&nbsp;&nbsp;outline: 2px solid var(--color-atomic-tangerine-500);<br />
              &nbsp;&nbsp;&nbsp;&nbsp;outline-offset: 2px;<br />
              &nbsp;&nbsp;{'}'}<br />
              {'}'}
            </code>
          </div>
        </Card>

        {/* scrollbar-hidden utility */}
        <Card>
          <Label>scrollbar-hidden — scrollable without visible scrollbar</Label>
          <div className="flex gap-4">
            <div className="flex-1">
              <p className="mb-2 text-xs font-medium text-gray-400">With scrollbar</p>
              <div className="h-28 overflow-auto rounded-xl border border-gray-200 p-4">
                <div className="space-y-3">
                  {Array.from({ length: 8 }, (_, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className="size-8 shrink-0 rounded-lg bg-gray-200" />
                      <div className="h-3 flex-1 rounded bg-gray-100" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="flex-1">
              <p className="mb-2 text-xs font-medium text-gray-400">With scrollbar-hidden</p>
              <div className="scrollbar-hidden h-28 overflow-auto rounded-xl border border-gray-200 p-4">
                <div className="space-y-3">
                  {Array.from({ length: 8 }, (_, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className="size-8 shrink-0 rounded-lg bg-atomic-tangerine-200" />
                      <div className="h-3 flex-1 rounded bg-atomic-tangerine-100" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* Combining custom utilities */}
        <Card variant="filled">
          <Label>Combining — custom utilities compose like any Tailwind class</Label>
          <div className="relative overflow-hidden rounded-xl bg-linear-to-br from-indigo-600 to-violet-700 p-8 sm:p-10">
            <div className="absolute -right-8 -top-8 size-40 rounded-full bg-white/10" />
            <div className="absolute -bottom-6 -left-6 size-32 rounded-full bg-white/10" />
            <div className="relative glass rounded-2xl p-6 card-hover cursor-pointer">
              <h3 className="text-lg font-bold text-gradient-tangerine">Custom utilities in action</h3>
              <p className="mt-2 text-sm text-gray-700">
                This card uses <code className="rounded bg-white/50 px-1 text-xs font-medium">glass</code> +{' '}
                <code className="rounded bg-white/50 px-1 text-xs font-medium">card-hover</code> +{' '}
                <code className="rounded bg-white/50 px-1 text-xs font-medium">text-gradient-tangerine</code> together.
              </p>
              <button className="focus-ring mt-4 rounded-xl bg-atomic-tangerine-500 px-4 py-2 text-sm font-medium text-white transition hover:bg-atomic-tangerine-600">
                Try focusing me
              </button>
            </div>
          </div>
        </Card>

      </div>
    </Section>
  )
}
