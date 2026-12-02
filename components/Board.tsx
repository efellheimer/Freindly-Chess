'use client'

import { Chess, type Square } from 'chess.js'
import { pieceSrc } from '@/lib/paths'
import { PIECE_NAME } from '@/lib/names'

const FILES = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h']
const RANKS = [8, 7, 6, 5, 4, 3, 2, 1]

type Props = {
  fen: string
  selected: string | null
  onSquare: (square: string) => void
  lastMove?: { from: string; to: string } | null
  coachSquares?: string[]
  disabled?: boolean
}

export default function Board({ fen, selected, onSquare, lastMove, coachSquares = [], disabled }: Props) {
  const chess = new Chess(fen)
  const legal = selected
    ? chess.moves({ square: selected as Square, verbose: true })
    : []
  const targets = new Map(legal.map((move) => [move.to, Boolean(move.captured || move.isEnPassant())]))
  const kingSquare = chess.inCheck()
    ? chess
        .board()
        .flat()
        .find((piece) => piece && piece.type === 'k' && piece.color === chess.turn())?.square
    : undefined

  return (
    <div className="board-frame">
      <div className="board" role="grid" aria-label="Chessboard">
        {RANKS.flatMap((rank) =>
          FILES.map((file) => {
            const square = `${file}${rank}`
            const piece = chess.get(square as Square)
            const fileIndex = file.charCodeAt(0) - 97
            const dark = (fileIndex + rank) % 2 === 0
            const isLast = lastMove?.from === square || lastMove?.to === square
            const isCoach = coachSquares.includes(square)
            const isSelected = selected === square
            const isCheck = kingSquare === square
            const shadows: string[] = []
            if (isLast) shadows.push('inset 0 0 0 99px rgba(120, 150, 50, 0.38)')
            if (isCoach) shadows.push('inset 0 0 0 4px #1d6b43')
            if (isSelected) shadows.push('inset 0 0 0 4px #c9a227')
            if (isCheck) shadows.push('inset 0 0 0 5px #9d1c1c')
            const capture = targets.get(square as Square)
            const pieceName = piece
              ? `${piece.color === 'w' ? 'White' : 'Black'} ${PIECE_NAME[piece.type]}`
              : 'empty'
            return (
              <button
                key={square}
                type="button"
                role="gridcell"
                className="square"
                data-square={square}
                aria-label={`${square}, ${pieceName}`}
                aria-pressed={isSelected}
                aria-disabled={disabled || undefined}
                onClick={() => {
                  if (!disabled) onSquare(square)
                }}
                style={{
                  background: dark ? '#b58863' : '#f0d9b5',
                  boxShadow: shadows.join(', ') || undefined,
                  color: dark ? '#f6efe4' : '#6b432c',
                }}
              >
                {rank === 1 ? <span className="coord file">{file}</span> : null}
                {file === 'a' ? <span className="coord rank">{rank}</span> : null}
                {targets.has(square as Square) ? <span className={capture ? 'ring' : 'dot'} /> : null}
                {piece ? (
                  <img src={pieceSrc(piece.color, piece.type)} alt="" draggable={false} />
                ) : null}
              </button>
            )
          }),
        )}
      </div>
    </div>
  )
}
