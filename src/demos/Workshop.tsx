export function Workshop() {
  return (
    <section className="scroll-mt-24" id="workshop">
      <h2 className="text-lg font-semibold tracking-tight text-gray-900 sm:text-xl">
        Workshop
      </h2>
      <p className="text-gradient-violet mt-1 text-sm text-gray-500">
        Your playground — edit classes below to experiment.
      </p>

      <div className="mt-6 space-y-10">
        {/* ── Step 1: bare <button> ── */}
        <div>
          <p className="mb-3 border-amber-600 text-right text-[11px] font-semibold tracking-widest text-gray-400 uppercase">
            1 — Bare button
          </p>
          <button className="bg-amber-100 text-atomic-tangerine-950 p-10 ml-2.5 border-black ">Click me !</button>
        </div>

        {/* ── Step 2: add padding + font ── */}
        {/* <div>
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-widest text-gray-400">2 — Padding & font</p>
          <button className="px-4 py-2 text-sm font-medium">Click me</button>
        </div> */}

        {/* ── Step 3: background + text color ── */}
        {/* <div>
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-widest text-gray-400">3 — Color</p>
          <button className="bg-gray-900 px-4 py-2 text-sm font-medium text-white">Click me</button>
        </div> */}

        {/* ── Step 4: rounded corners ── */}
        {/* <div>
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-widest text-gray-400">4 — Rounded</p>
          <button className="rounded-xl bg-gray-900 px-4 py-2 text-sm font-medium text-white">Click me</button>
        </div> */}

        {/* ── Step 5: hover state ── */}
        {/* <div>
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-widest text-gray-400">5 — Hover</p>
          <button className="rounded-xl bg-gray-900 px-4 py-2 text-sm font-medium text-white hover:bg-gray-700">Click me</button>
        </div> */}

        {/* ── Step 6: transition + active ── */}
        {/* <div>
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-widest text-gray-400">6 — Transition & active press</p>
          <button className="rounded-xl bg-gray-900 px-4 py-2 text-sm font-medium text-white transition-all hover:bg-gray-700 active:scale-95">Click me</button>
        </div> */}

        {/* ── Step 7: shadow ── */}
        {/* <div>
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-widest text-gray-400">7 — Shadow</p>
          <button className="rounded-xl bg-gray-900 px-4 py-2 text-sm font-medium text-white shadow-md transition-all hover:bg-gray-700 active:scale-95">Click me</button>
        </div> */}

        {/* ── Step 8: focus ring ── */}
        {/* <div>
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-widest text-gray-400">8 — Focus ring (tab to see)</p>
          <button className="rounded-xl bg-gray-900 px-4 py-2 text-sm font-medium text-white shadow-md transition-all hover:bg-gray-700 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-900">Click me</button>
        </div> */}

        {/* ── Step 9: disabled ── */}
        {/* <div>
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-widest text-gray-400">9 — Disabled</p>
          <button disabled className="rounded-xl bg-gray-900 px-4 py-2 text-sm font-medium text-white shadow-md transition-all hover:bg-gray-700 active:scale-95 disabled:pointer-events-none disabled:opacity-50">Click me</button>
        </div> */}

        {/* ── Step 10: outline variant ── */}
        {/* <div>
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-widest text-gray-400">10 — Outline variant</p>
          <button className="rounded-xl border-2 border-gray-900 bg-transparent px-4 py-2 text-sm font-medium text-gray-900 transition-all hover:bg-gray-900 hover:text-white active:scale-95">Click me</button>
        </div> */}

        {/* ── Step 11: gradient ── */}
        {/* <div>
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-widest text-gray-400">11 — Gradient</p>
          <button className="rounded-xl bg-linear-to-r from-violet-600 to-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-lg shadow-indigo-500/25 transition-all hover:brightness-110 active:scale-95">Click me</button>
        </div> */}

        {/* ── Step 12: tangerine theme ── */}
        {/* <div>
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-widest text-gray-400">12 — Custom theme color</p>
          <button className="rounded-xl bg-atomic-tangerine-500 px-4 py-2 text-sm font-medium text-white shadow-lg shadow-atomic-tangerine-500/25 transition-all hover:bg-atomic-tangerine-600 active:scale-95">Click me</button>
        </div> */}

        {/* ── Sandbox: your turn ── */}
        {/* <div className="rounded-2xl border-2 border-dashed border-gray-300 bg-white p-8">
          <p className="mb-4 text-[11px] font-semibold uppercase tracking-widest text-atomic-tangerine-500">Your sandbox — edit the classes below</p>
          <button className="rounded-xl bg-gray-900 px-4 py-2 text-sm font-medium text-white">
            Edit me
          </button>
        </div> */}
      </div>
    </section>
  )
}
