'use client'

import { useEffect, useState } from 'react'
import { Chess, type PieceSymbol, type Square } from 'chess.js'

export function useBoardInput(
  fen: string,
  onMove: (from: string, to: string, promotion?: string) => void,
  disabled = false,
) {
  const [selected, setSelected] = useState<string | null>(null)
  const [promo, setPromo] = useState<{ from: string; to: string } | null>(null)

  useEffect(() => {
    setSelected(null)
    setPromo(null)
  }, [fen])

  function onSquare(square: string) {
    if (disabled) return
    const chess = new Chess(fen)
    if (selected) {
      const moves = chess.moves({ square: selected as Square, verbose: true }).filter((move) => move.to === square)
      if (moves.length > 0) {
        if (moves.some((move) => move.promotion)) {
          setPromo({ from: selected, to: square })
          return
        }
        onMove(selected, square)
        setSelected(null)
        return
      }
    }
    const piece = chess.get(square as Square)
    if (piece && piece.color === chess.turn()) {
      setSelected(square)
      setPromo(null)
      return
    }
    setSelected(null)
    setPromo(null)
  }

  function choosePromo(promotion: PieceSymbol) {
    if (!promo || disabled) return
    onMove(promo.from, promo.to, promotion)
    setPromo(null)
    setSelected(null)
  }

  return {
    selected,
    promo,
    onSquare,
    choosePromo,
    turn: new Chess(fen).turn(),
  }
}
