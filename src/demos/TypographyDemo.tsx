import { Card } from '../stories/Card'
import { Section, Label } from './shared'

export function TypographyDemo() {
  return (
    <Section title="Typography" description="Font sizes, weights, tracking, leading, decoration, and text utilities.">
      <div className="space-y-8">

        <Card>
          <div className="space-y-8">
            <div>
              <Label>Font sizes — text-xs to text-5xl</Label>
              <div className="space-y-3">
                <p className="text-xs text-gray-600">text-xs — The quick brown fox jumps over the lazy dog</p>
                <p className="text-sm text-gray-600">text-sm — The quick brown fox jumps over the lazy dog</p>
                <p className="text-base text-gray-700">text-base — The quick brown fox jumps over the lazy dog</p>
                <p className="text-lg text-gray-700">text-lg — The quick brown fox jumps</p>
                <p className="text-xl text-gray-800">text-xl — The quick brown fox</p>
                <p className="text-2xl text-gray-800">text-2xl — The quick brown fox</p>
                <p className="text-3xl text-gray-900">text-3xl — Quick brown fox</p>
                <p className="hidden text-4xl text-gray-900 sm:block">text-4xl — Quick brown</p>
                <p className="hidden text-5xl text-gray-900 lg:block">text-5xl — Quick</p>
              </div>
            </div>

            <div>
              <Label>Font weights — thin to black</Label>
              <div className="space-y-2 text-lg text-gray-800">
                <p className="font-thin">font-thin (100)</p>
                <p className="font-light">font-light (300)</p>
                <p className="font-normal">font-normal (400)</p>
                <p className="font-medium">font-medium (500)</p>
                <p className="font-semibold">font-semibold (600)</p>
                <p className="font-bold">font-bold (700)</p>
                <p className="font-extrabold">font-extrabold (800)</p>
                <p className="font-black">font-black (900)</p>
              </div>
            </div>

            <div>
              <Label>Letter spacing — tracking</Label>
              <div className="space-y-2 text-base text-gray-700">
                <p className="tracking-tighter">tracking-tighter — Tightly packed letters</p>
                <p className="tracking-tight">tracking-tight — Slightly tighter</p>
                <p className="tracking-normal">tracking-normal — Default spacing</p>
                <p className="tracking-wide">tracking-wide — A bit wider</p>
                <p className="tracking-wider">tracking-wider — Even wider</p>
                <p className="tracking-widest">tracking-widest — Maximum spacing</p>
              </div>
            </div>

            <div>
              <Label>Line height — leading</Label>
              <div className="grid gap-6 sm:grid-cols-3">
                <div>
                  <p className="mb-1 text-xs font-medium text-gray-400">leading-tight</p>
                  <p className="text-sm leading-tight text-gray-600">This text has tight line height making it compact and dense for headings or labels that need less vertical space.</p>
                </div>
                <div>
                  <p className="mb-1 text-xs font-medium text-gray-400">leading-normal</p>
                  <p className="text-sm leading-normal text-gray-600">This text has the default line height, good for most body text. Comfortable reading for paragraphs of content.</p>
                </div>
                <div>
                  <p className="mb-1 text-xs font-medium text-gray-400">leading-relaxed</p>
                  <p className="text-sm leading-relaxed text-gray-600">This text has relaxed line height giving each line more breathing room. Great for long-form reading.</p>
                </div>
              </div>
            </div>

            <div>
              <Label>Text decoration & transform</Label>
              <div className="flex flex-wrap gap-4 text-sm sm:gap-6">
                <span className="underline decoration-indigo-500 decoration-2 underline-offset-4 text-gray-700">underline</span>
                <span className="line-through text-gray-400">line-through</span>
                <span className="overline decoration-pink-500 text-gray-700">overline</span>
                <span className="uppercase text-gray-700">uppercase</span>
                <span className="lowercase text-gray-700">LOWERCASE</span>
                <span className="capitalize text-gray-700">capitalize this</span>
                <span className="italic text-gray-700">italic</span>
              </div>
            </div>

            <div>
              <Label>Truncation & line clamp</Label>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <p className="mb-1 text-xs font-medium text-gray-400">truncate (single line)</p>
                  <p className="truncate text-sm text-gray-600">
                    This is a very long piece of text that will be truncated with an ellipsis because it doesn't fit the container width.
                  </p>
                </div>
                <div>
                  <p className="mb-1 text-xs font-medium text-gray-400">line-clamp-2</p>
                  <p className="line-clamp-2 text-sm text-gray-600">
                    This text will be clamped to exactly two lines. Any content beyond the second line will be hidden with an ellipsis at the end. This is useful for card descriptions and previews.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Card>

        <Card variant="filled">
          <Label>Gradient text — bg-clip-text + text-transparent</Label>
          <div className="space-y-4">
            <p className="text-2xl font-extrabold sm:text-3xl lg:text-4xl">
              <span className="bg-linear-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent">Violet to indigo</span>
            </p>
            <p className="text-2xl font-extrabold sm:text-3xl lg:text-4xl">
              <span className="bg-linear-to-r from-pink-500 via-red-500 to-yellow-500 bg-clip-text text-transparent">Pink via red to yellow</span>
            </p>
            <p className="text-2xl font-extrabold sm:text-3xl lg:text-4xl">
              <span className="bg-linear-to-r from-emerald-500 to-cyan-500 bg-clip-text text-transparent">Emerald to cyan</span>
            </p>
            <p className="text-2xl font-extrabold sm:text-3xl lg:text-4xl">
              <span className="bg-linear-to-r from-amber-500 via-orange-600 to-rose-600 bg-clip-text text-transparent">Amber via orange to rose</span>
            </p>
          </div>
        </Card>
      </div>
    </Section>
  )
}
