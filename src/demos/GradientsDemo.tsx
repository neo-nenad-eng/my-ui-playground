import { Card } from '../stories/Card'
import { Section, Label, Swatch } from './shared'

export function GradientsDemo() {
  return (
    <Section title="Gradients" description="Background gradients, color swatches, rings, and opacity.">
      <div className="space-y-8">

        <Card>
          <Label>Linear gradients — from / via / to</Label>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { cls: 'bg-linear-to-r from-violet-600 to-indigo-600', lbl: 'violet → indigo' },
              { cls: 'bg-linear-to-r from-pink-500 to-rose-500', lbl: 'pink → rose' },
              { cls: 'bg-linear-to-r from-sky-400 to-blue-600', lbl: 'sky → blue' },
              { cls: 'bg-linear-to-r from-emerald-400 to-cyan-500', lbl: 'emerald → cyan' },
              { cls: 'bg-linear-to-r from-amber-400 via-orange-500 to-red-500', lbl: 'amber → orange → red' },
              { cls: 'bg-linear-to-r from-fuchsia-500 via-purple-600 to-indigo-700', lbl: 'fuchsia → purple → indigo' },
              { cls: 'bg-linear-to-br from-violet-500 via-purple-500 to-pink-500', lbl: '↘ violet → purple → pink' },
              { cls: 'bg-linear-to-bl from-sky-400 via-cyan-300 to-emerald-400', lbl: '↙ sky → cyan → emerald' },
              { cls: 'bg-linear-to-t from-gray-900 via-gray-600 to-gray-400', lbl: '↑ dark to light' },
            ].map(({ cls, lbl }) => (
              <div key={lbl}>
                <div className={`h-20 rounded-xl ${cls} sm:h-24`} />
                <p className="mt-2 text-xs text-gray-500">{lbl}</p>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <Label>Color swatches — a few from the palette</Label>
          <div className="space-y-6">
            {[
              { name: 'Gray', shades: ['bg-gray-100', 'bg-gray-200', 'bg-gray-400', 'bg-gray-600', 'bg-gray-800', 'bg-gray-950'] },
              { name: 'Indigo', shades: ['bg-indigo-100', 'bg-indigo-200', 'bg-indigo-400', 'bg-indigo-500', 'bg-indigo-700', 'bg-indigo-950'] },
              { name: 'Emerald', shades: ['bg-emerald-100', 'bg-emerald-200', 'bg-emerald-400', 'bg-emerald-500', 'bg-emerald-700', 'bg-emerald-950'] },
              { name: 'Rose', shades: ['bg-rose-100', 'bg-rose-200', 'bg-rose-400', 'bg-rose-500', 'bg-rose-700', 'bg-rose-950'] },
            ].map(({ name, shades }) => (
              <div key={name}>
                <p className="mb-2 text-xs font-medium text-gray-500">{name}</p>
                <div className="flex gap-2 sm:gap-3">
                  {shades.map((s) => (
                    <Swatch key={s} className={s} label={s.replace('bg-', '')} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <Label>Opacity & background blend</Label>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="relative h-32 overflow-hidden rounded-xl bg-linear-to-br from-violet-600 to-indigo-600 sm:h-40">
              <div className="absolute inset-0 flex items-center justify-center text-lg font-bold text-white">
                opacity-100
              </div>
            </div>
            <div className="relative h-32 overflow-hidden rounded-xl bg-linear-to-br from-violet-600 to-indigo-600 opacity-60 sm:h-40">
              <div className="absolute inset-0 flex items-center justify-center text-lg font-bold text-white">
                opacity-60
              </div>
            </div>
            <div className="relative h-32 overflow-hidden rounded-xl bg-linear-to-br from-violet-600 to-indigo-600 opacity-30 sm:h-40">
              <div className="absolute inset-0 flex items-center justify-center text-lg font-bold text-white">
                opacity-30
              </div>
            </div>
            <div className="relative h-32 overflow-hidden rounded-xl sm:h-40">
              <div className="absolute inset-0 bg-linear-to-br from-violet-600 to-indigo-600" />
              <div className="absolute inset-0 bg-white/50 backdrop-blur-sm" />
              <div className="relative flex h-full items-center justify-center text-lg font-bold text-violet-900">
                backdrop-blur + overlay
              </div>
            </div>
          </div>
        </Card>
      </div>
    </Section>
  )
}
