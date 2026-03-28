interface StartScreenProps {
  onStart: () => void;
}

export function StartScreen({ onStart }: StartScreenProps) {
  return (
    <div className="spell-stars flex min-h-full items-center justify-center px-4 py-10 sm:px-6">
      <div className="w-full max-w-xl">
        <section className="parchment-panel ornate-frame rounded-2xl px-6 py-8 sm:px-10">
          <p className="mb-3 text-center text-xs tracking-[0.34em] text-[#6b3d18] uppercase sm:text-sm">
            Hogwarts Social Hall
          </p>
          <h1
            className="mb-2 text-center text-4xl leading-tight font-bold text-[#5b0d1f] sm:text-5xl"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Spellbound Bingo
          </h1>
          <p className="mx-auto mb-7 max-w-md text-center text-lg text-[#442313]">
            Enter the Great Hall and cast social spells. Mark each charm when you find a fellow witch or wizard who matches it.
          </p>

          <div className="mb-8 rounded-xl border border-[#bd9650] bg-[#fbf4df]/80 px-4 py-5 shadow-[0_8px_20px_rgba(45,22,8,0.2)]">
            <h2
              className="mb-3 text-center text-xl font-semibold text-[#621224]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Enchanted Rules
            </h2>
            <ul className="space-y-2 text-base text-[#3f2314]">
              <li>• Find someone who can fulfill the spell written on a square.</li>
              <li>• Tap the square to cast and seal that charm.</li>
              <li>• Complete five in a row to awaken the house magic.</li>
            </ul>
          </div>

          <button
            onClick={onStart}
            className="enchanted-button w-full rounded-xl px-8 py-4 text-lg font-semibold text-[#fff1cd]"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Cast Opening Spell
          </button>
        </section>
      </div>
    </div>
  );
}
