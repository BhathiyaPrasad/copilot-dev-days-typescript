interface BingoModalProps {
  onDismiss: () => void;
}

export function BingoModal({ onDismiss }: BingoModalProps) {
  return (
    <div className="winning-modal fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="parchment-panel ornate-frame relative w-full max-w-sm rounded-2xl px-6 py-8 text-center">
        <div className="sparkle-ring" aria-hidden="true" />

        <p className="mb-2 text-xs tracking-[0.24em] text-[#6a4120] uppercase">House Magic</p>
        <h2
          className="mb-3 text-4xl font-bold text-[#6f0e22]"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          ⚡ BINGO ⚡
        </h2>
        <p className="mb-6 text-lg text-[#432312]">
          You completed a spell line and lit the Great Hall with Gryffindor fire.
        </p>

        <button
          onClick={onDismiss}
          className="enchanted-button w-full rounded-xl px-6 py-3 text-lg font-semibold text-[#fff0c8]"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          Return to the Hunt
        </button>
      </div>
    </div>
  );
}
