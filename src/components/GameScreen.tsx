import type { BingoSquareData } from '../types';
import { BingoBoard } from './BingoBoard';

interface GameScreenProps {
  board: BingoSquareData[];
  winningSquareIds: Set<number>;
  hasBingo: boolean;
  onSquareClick: (squareId: number) => void;
  onReset: () => void;
}

export function GameScreen({
  board,
  winningSquareIds,
  hasBingo,
  onSquareClick,
  onReset,
}: GameScreenProps) {
  return (
    <div className="spell-stars flex min-h-full flex-col px-3 py-4 sm:px-6">
      <header className="mb-4 rounded-xl border border-[#bf9648]/60 bg-[#17121f]/85 px-3 py-3 shadow-[0_10px_24px_rgba(0,0,0,0.33)] sm:px-4">
        <div className="flex items-center justify-between gap-2">
          <button
            onClick={onReset}
            className="rounded-lg border border-[#c39b54]/55 bg-[#2c111d] px-3 py-1.5 text-sm text-[#f1dcaa] transition hover:bg-[#3a1524]"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            ← Return to Hall
          </button>

          <h1
            className="text-center text-xl font-bold text-[#f1d48e] sm:text-2xl"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Gryffindor Spell Hunt
          </h1>
          <div className="w-[104px] sm:w-[126px]" aria-hidden="true" />
        </div>

        <p className="mt-3 text-center text-sm text-[#dcc89f] sm:text-base">
          Cast each square by finding a wizard who matches the charm.
        </p>
      </header>

      {hasBingo && (
        <div className="magic-banner mb-4 rounded-lg px-3 py-2 text-center text-sm font-semibold sm:text-base">
          ⚡ BINGO! You awakened a five-spell line.
        </div>
      )}

      <div className="flex flex-1 items-center justify-center pb-2">
        <BingoBoard
          board={board}
          winningSquareIds={winningSquareIds}
          onSquareClick={onSquareClick}
        />
      </div>
    </div>
  );
}
