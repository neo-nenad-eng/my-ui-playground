import { Card } from '../stories/Card'
import { Section, Label } from './shared'

export function EffectsDemo() {
  return (
    <Section title="Effects" description="Shadows, rings, borders, rounded corners, and transforms.">
      <div className="space-y-8">

        <Card>
          <Label>Shadows — from subtle to dramatic</Label>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {['shadow-sm', 'shadow', 'shadow-md', 'shadow-lg', 'shadow-xl', 'shadow-2xl'].map((s) => (
              <div key={s} className={`flex h-20 items-center justify-center rounded-xl bg-white text-xs font-medium text-gray-600 ${s}`}>
                {s}
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <Label>Colored shadows</Label>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            <div className="flex h-20 items-center justify-center rounded-xl bg-violet-500 text-xs font-bold text-white shadow-lg shadow-violet-500/50">violet</div>
            <div className="flex h-20 items-center justify-center rounded-xl bg-sky-500 text-xs font-bold text-white shadow-lg shadow-sky-500/50">sky</div>
            <div className="flex h-20 items-center justify-center rounded-xl bg-emerald-500 text-xs font-bold text-white shadow-lg shadow-emerald-500/50">emerald</div>
            <div className="flex h-20 items-center justify-center rounded-xl bg-rose-500 text-xs font-bold text-white shadow-lg shadow-rose-500/50">rose</div>
          </div>
        </Card>

        <Card>
          <Label>Ring utilities — border-like outlines</Label>
          <div className="flex flex-wrap gap-4">
            <div className="flex size-16 items-center justify-center rounded-xl bg-white text-[10px] font-medium text-gray-500 ring-1 ring-gray-200">ring-1</div>
            <div className="flex size-16 items-center justify-center rounded-xl bg-white text-[10px] font-medium text-gray-500 ring-2 ring-gray-300">ring-2</div>
            <div className="flex size-16 items-center justify-center rounded-xl bg-white text-[10px] font-medium text-indigo-600 ring-2 ring-indigo-500">indigo</div>
            <div className="flex size-16 items-center justify-center rounded-xl bg-white text-[10px] font-medium text-emerald-600 ring-2 ring-emerald-500">emerald</div>
            <div className="flex size-16 items-center justify-center rounded-xl bg-white text-[10px] font-medium text-rose-600 ring-2 ring-rose-500">rose</div>
            <div className="flex size-16 items-center justify-center rounded-xl bg-white text-[10px] font-medium text-violet-600 ring-2 ring-violet-500 ring-offset-2">offset-2</div>
          </div>
        </Card>

        <Card>
          <Label>Border radius — from none to full</Label>
          <div className="flex flex-wrap items-center gap-4">
            {[
              ['rounded-none', 'none'],
              ['rounded-sm', 'sm'],
              ['rounded', 'default'],
              ['rounded-md', 'md'],
              ['rounded-lg', 'lg'],
              ['rounded-xl', 'xl'],
              ['rounded-2xl', '2xl'],
              ['rounded-3xl', '3xl'],
              ['rounded-full', 'full'],
            ].map(([cls, lbl]) => (
              <div key={cls} className="text-center">
                <div className={`size-14 bg-indigo-500 ${cls}`} />
                <p className="mt-1.5 text-[10px] text-gray-500">{lbl}</p>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <Label>Transforms — scale, rotate, translate on hover</Label>
          <div className="flex flex-wrap gap-6">
            <div className="flex size-20 cursor-pointer items-center justify-center rounded-xl bg-indigo-500 text-xs font-bold text-white transition-transform hover:scale-110">
              hover:scale
            </div>
            <div className="flex size-20 cursor-pointer items-center justify-center rounded-xl bg-pink-500 text-xs font-bold text-white transition-transform hover:-rotate-12">
              hover:rotate
            </div>
            <div className="flex size-20 cursor-pointer items-center justify-center rounded-xl bg-emerald-500 text-xs font-bold text-white transition-transform hover:-translate-y-2">
              hover:lift
            </div>
            <div className="flex size-20 cursor-pointer items-center justify-center rounded-xl bg-amber-500 text-xs font-bold text-white transition-all hover:scale-110 hover:shadow-xl hover:shadow-amber-500/30">
              combined
            </div>
          </div>
        </Card>
      </div>
    </Section>
  )
}
