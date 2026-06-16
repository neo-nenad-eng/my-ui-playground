import { useState } from 'react'
import { Button } from './stories/Button'
import { TypographyDemo } from './demos/TypographyDemo'
import { GradientsDemo } from './demos/GradientsDemo'
import { EffectsDemo } from './demos/EffectsDemo'
import { ButtonsDemo } from './demos/ButtonsDemo'
import { InputsDemo } from './demos/InputsDemo'
import { CardsDemo } from './demos/CardsDemo'
import { FormsDemo } from './demos/FormsDemo'
import { CustomThemeDemo } from './demos/CustomThemeDemo'
import { CustomUtilitiesDemo } from './demos/CustomUtilitiesDemo'
import { Workshop } from './demos/Workshop'

const navLinks = ['Workshop', 'Custom theme', 'Utilities', 'Typography', 'Gradients', 'Effects', 'Buttons', 'Inputs', 'Cards', 'Forms']

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-gray-50/50 font-sans antialiased">

      {/* ─── Responsive navbar ─── */}
      <header className="sticky top-0 z-50 border-b border-gray-200/60 bg-white/80 backdrop-blur-lg">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 sm:py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex size-8 items-center justify-center rounded-lg bg-linear-to-br from-violet-600 to-indigo-600 text-xs font-bold text-white shadow-md shadow-indigo-500/25 sm:size-9 sm:rounded-xl sm:text-sm">
              UI
            </div>
            <span className="text-base font-semibold tracking-tight text-gray-900 sm:text-lg">Playground</span>
          </div>

          <nav className="hidden items-center gap-1 md:flex">
            {navLinks.map((l) => (
              <a key={l} href={`#${l.toLowerCase().replace(/\s+/g, '-')}`} className="rounded-lg px-3 py-1.5 text-sm text-gray-500 transition hover:bg-gray-100 hover:text-gray-900">
                {l}
              </a>
            ))}
            <div className="ml-2 h-5 w-px bg-gray-200" />
            <Button variant="gradient" size="sm" className="ml-2">Get started</Button>
          </nav>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex size-9 items-center justify-center rounded-lg text-gray-500 transition hover:bg-gray-100 md:hidden"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="size-5">
              {menuOpen ? (
                <path d="M6.28 5.22a.75.75 0 00-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 101.06 1.06L10 11.06l3.72 3.72a.75.75 0 101.06-1.06L11.06 10l3.72-3.72a.75.75 0 00-1.06-1.06L10 8.94 6.28 5.22z" />
              ) : (
                <path fillRule="evenodd" d="M2 4.75A.75.75 0 012.75 4h14.5a.75.75 0 010 1.5H2.75A.75.75 0 012 4.75zm0 5A.75.75 0 012.75 9h14.5a.75.75 0 010 1.5H2.75A.75.75 0 012 9.75zm0 5a.75.75 0 01.75-.75h14.5a.75.75 0 010 1.5H2.75a.75.75 0 01-.75-.75z" clipRule="evenodd" />
              )}
            </svg>
          </button>
        </div>

        {menuOpen && (
          <nav className="border-t border-gray-100 px-4 pb-4 pt-2 md:hidden">
            {navLinks.map((l) => (
              <a key={l} href={`#${l.toLowerCase().replace(/\s+/g, '-')}`} onClick={() => setMenuOpen(false)} className="block rounded-lg px-3 py-2 text-sm text-gray-600 transition hover:bg-gray-100">
                {l}
              </a>
            ))}
            <Button variant="gradient" size="sm" className="mt-3 w-full">Get started</Button>
          </nav>
        )}
      </header>

      <main className="mx-auto max-w-6xl space-y-16 px-4 py-10 sm:space-y-20 sm:px-6 sm:py-16 lg:py-20">

        {/* Hero */}
        <div className="text-center sm:text-left">
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
            <span className="text-gradient-violet">
              Tailwind utilities
            </span>
            <br />
            <span className="text-gray-900">showcase</span>
          </h1>
          <p className="mt-3 text-sm text-gray-500 sm:text-base lg:text-lg">
            Font styles, gradients, outlines, colors, effects — resize the browser for responsive demos.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Button variant="gradient" size="lg">Explore components</Button>
            <Button variant="outline" size="lg">View on GitHub</Button>
          </div>
        </div>

        {/* Demo sections */}
        <Workshop />

        <CustomThemeDemo /> 

        <CustomUtilitiesDemo />
        <TypographyDemo />
        <GradientsDemo />
        <EffectsDemo />
        <ButtonsDemo />
        <InputsDemo />
        <CardsDemo />
        <FormsDemo />

      </main>

      <footer className="border-t border-gray-200/60 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-3 px-4 py-8 text-xs text-gray-400 sm:flex-row sm:justify-between sm:px-6">
          <span>Built with React + Tailwind CSS v4</span>
          <span className="hidden sm:inline">Resize the window to see responsive breakpoints</span>
        </div>
      </footer>
    </div>
  )
}

export default App
