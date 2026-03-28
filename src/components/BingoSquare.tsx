import type { BingoSquareData } from '../types';

interface BingoSquareProps {
  square: BingoSquareData;
  isWinning: boolean;
  onClick: () => void;
}

export function BingoSquare({ square, isWinning, onClick }: BingoSquareProps) {
  const baseClasses =
    'bingo-square relative flex min-h-[68px] items-center justify-center rounded-md border px-1.5 py-1 text-center text-[11px] leading-tight sm:min-h-[76px] sm:text-xs';

  const stateClasses = square.isMarked
    ? isWinning
      ? 'bingo-square-marked bingo-square-winning'
      : 'bingo-square-marked'
    : 'bg-[#f4e8c7] text-[#402210] border-[#b08d4f]';

  const freeSpaceClasses = square.isFreeSpace ? 'free-space font-semibold text-[12px] sm:text-sm' : '';

  return (
    <button
      onClick={onClick}
      disabled={square.isFreeSpace}
      className={`${baseClasses} ${stateClasses} ${freeSpaceClasses}`}
      aria-pressed={square.isMarked}
      aria-label={square.isFreeSpace ? 'Free spell' : square.text}
      style={{ fontFamily: 'var(--font-body)' }}
    >
      {square.isFreeSpace ? (
        <span className="flex flex-col items-center">
          <span className="free-icon text-lg">✦</span>
          <span>FREE SPELL</span>
        </span>
      ) : (
        <span className="wrap-break-word hyphens-auto">{square.text}</span>
      )}

      {square.isMarked && !square.isFreeSpace && (
        <span className="absolute top-0.5 right-1 text-xs text-[#f0d692]">✧</span>
      )}
    </button>
  );
}
