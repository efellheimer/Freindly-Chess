'use client'

import type { PieceSymbol } from 'chess.js'
import { pieceSrc } from '@/lib/paths'
import { PIECE_NAME } from '@/lib/names'

const CHOICES: PieceSymbol[] = ['q', 'r', 'b', 'n']

export default function Promotion({
  color,
  onPick,
}: {
  color: 'w' | 'b'
  onPick: (piece: PieceSymbol) => void
}) {
  return (
    <div className="promo" role="dialog" aria-label="Choose what the pawn becomes">
      {CHOICES.map((piece) => (
        <button key={piece} type="button" onClick={() => onPick(piece)}>
          <img src={pieceSrc(color, piece)} alt="" />
          <span>{PIECE_NAME[piece][0].toUpperCase() + PIECE_NAME[piece].slice(1)}</span>
        </button>
      ))}
    </div>
  )
}
