import { Chess, type Square } from 'chess.js'
import { PIECE_NAME, TRADE } from './names'

/**
 * After the side to move has just changed, describe a piece the mover left
 * hanging. A piece is hanging when the opponent can take it for free, or
 * can take it with a cheaper piece.
 */
export function hangingWarning(fen: string): string | null {
  const chess = new Chess(fen)
  const captures = chess.moves({ verbose: true }).filter((move) => move.captured && move.captured !== 'k')
  type Threat = {
    loss: number
    square: string
    victim: string
    attacker: string
    from: string
    free: boolean
  }
  const threats: Threat[] = []

  for (const move of captures) {
    const attacker = chess.get(move.from)
    const captured = move.captured
    if (!attacker || !captured) continue
    const next = new Chess(fen)
    next.move(move)
    const replies = next.moves({ verbose: true }).filter((reply) => reply.to === move.to && reply.captured)
    const free = replies.length === 0
    const loss = free ? TRADE[captured] : TRADE[captured] - TRADE[attacker.type]
    if (loss <= 0) continue
    const square = move.isEnPassant() ? (`${move.to[0]}${move.from[1]}` as Square) : move.to
    threats.push({
      loss,
      square,
      victim: captured,
      attacker: attacker.type,
      from: move.from,
      free,
    })
  }

  if (threats.length === 0) return null
  threats.sort((a, b) => b.loss - a.loss)
  const worst = threats[0]
  const piece = PIECE_NAME[worst.victim]
  const attacker = PIECE_NAME[worst.attacker]
  const another =
    new Set(threats.map((threat) => threat.square)).size > 1
      ? ' Another of your pieces is loose too.'
      : ''
  if (worst.free) {
    return `Your ${piece} on ${worst.square} is hanging. Black's ${attacker} on ${worst.from} can take it, and nothing is protecting it.${another}`
  }
  return `Your ${piece} on ${worst.square} is hanging. Black's ${attacker} on ${worst.from} can take it, and you would lose your ${piece} for a ${attacker}.${another}`
}
