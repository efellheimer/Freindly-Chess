import { Chess, type Move, type PieceSymbol, type Square } from 'chess.js'
import { MATERIAL } from './names'

export type Level = 'easy' | 'medium' | 'hard'
export type EngineMove = { from: Square; to: Square; promotion?: PieceSymbol }

const NODE_LIMIT = 70000

function evaluateWhite(chess: Chess): number {
  let score = 0
  const board = chess.board()
  for (let rankIndex = 0; rankIndex < 8; rankIndex += 1) {
    for (let fileIndex = 0; fileIndex < 8; fileIndex += 1) {
      const piece = board[rankIndex][fileIndex]
      if (!piece) continue
      const file = fileIndex
      const rank = 8 - rankIndex
      const center = Math.abs(file - 3.5) + Math.abs(rank - 4.5)
      let bonus = 0
      if (piece.type === 'p') bonus += (4 - center) * 4
      else if (piece.type === 'n') bonus += (4 - center) * 7
      else if (piece.type === 'b') bonus += (4 - center) * 4
      else if (piece.type === 'k') {
        const home = piece.color === 'w' ? rank === 1 : rank === 8
        if (home && (file === 2 || file === 6)) bonus += 28
        if (file === 3 || file === 4) bonus -= 8
      }
      const value = MATERIAL[piece.type] + bonus
      score += piece.color === 'w' ? value : -value
    }
  }
  return score
}

function evaluateSide(chess: Chess): number {
  const score = evaluateWhite(chess)
  return chess.turn() === 'w' ? score : -score
}

function orderMoves(moves: Move[]): Move[] {
  return [...moves].sort((a, b) => scoreMove(b) - scoreMove(a))
}

function scoreMove(move: Move): number {
  let score = 0
  if (move.captured) score += MATERIAL[move.captured]
  if (move.promotion === 'q') score += 800
  else if (move.promotion) score -= 200
  if (move.san.includes('#')) score += 2000
  else if (move.san.includes('+')) score += 40
  return score
}

type Budget = { nodes: number; aborted: boolean; started: number; limitMs: number }

function outOfTime(budget: Budget): boolean {
  return budget.nodes > NODE_LIMIT || (budget.nodes % 48 === 0 && Date.now() - budget.started > budget.limitMs)
}

function search(chess: Chess, depth: number, alpha: number, beta: number, ply: number, budget: Budget): number {
  budget.nodes += 1
  if (outOfTime(budget)) {
    budget.aborted = true
    return evaluateSide(chess)
  }
  if (chess.isCheckmate()) return -100000 + ply
  if (chess.isDraw()) return 0
  if (depth === 0) return quiesce(chess, alpha, beta, ply, 1, budget)

  let best = -Infinity
  for (const move of orderMoves(chess.moves({ verbose: true }))) {
    chess.move(move)
    const score = -search(chess, depth - 1, -beta, -alpha, ply + 1, budget)
    chess.undo()
    if (score > best) best = score
    if (score > alpha) alpha = score
    if (alpha >= beta || budget.aborted) break
  }
  return best
}

function quiesce(
  chess: Chess,
  alpha: number,
  beta: number,
  ply: number,
  left: number,
  budget: Budget,
): number {
  if (chess.isCheckmate()) return -100000 + ply
  if (chess.isDraw()) return 0
  const inCheck = chess.inCheck()
  if (!inCheck) {
    const stand = evaluateSide(chess)
    if (stand >= beta) return beta
    if (stand > alpha) alpha = stand
  }
  if (left <= 0) return inCheck ? evaluateSide(chess) : alpha
  const moves = chess
    .moves({ verbose: true })
    .filter((move) => inCheck || move.captured || move.promotion)
  if (moves.length === 0) return evaluateSide(chess)
  for (const move of orderMoves(moves)) {
    budget.nodes += 1
    if (outOfTime(budget)) {
      budget.aborted = true
      return evaluateSide(chess)
    }
    chess.move(move)
    const score = -quiesce(chess, -beta, -alpha, ply + 1, left - 1, budget)
    chess.undo()
    if (score >= beta) return beta
    if (score > alpha) alpha = score
  }
  return alpha
}

function bestMove(chess: Chess, maxDepth: number, limitMs: number): Move {
  const moves = orderMoves(chess.moves({ verbose: true }).filter((move) => !move.promotion || move.promotion === 'q'))
  const pool = moves.length > 0 ? moves : orderMoves(chess.moves({ verbose: true }))
  let best = pool[0]
  const started = Date.now()
  for (let depth = 1; depth <= maxDepth; depth += 1) {
    if (depth > 1 && Date.now() - started > limitMs) break
    const budget: Budget = { nodes: 0, aborted: false, started, limitMs }
    let localBest = best
    let localScore = -Infinity
    const ordered = [best, ...pool.filter((move) => move.lan !== best.lan)]
    for (const move of ordered) {
      chess.move(move)
      const score = -search(chess, depth - 1, -Infinity, Infinity, 1, budget)
      chess.undo()
      if (score > localScore) {
        localScore = score
        localBest = move
      }
      if (budget.aborted) break
    }
    if (budget.aborted) break
    best = localBest
  }
  return best
}

function toEngineMove(move: Move): EngineMove {
  return {
    from: move.from,
    to: move.to,
    promotion: move.promotion,
  }
}

export function chooseMove(fen: string, level: Level): EngineMove | null {
  const chess = new Chess(fen)
  const legal = chess.moves({ verbose: true })
  if (legal.length === 0) return null
  const sensible = legal.filter((move) => !move.promotion || move.promotion === 'q')
  const pool = sensible.length > 0 ? sensible : legal
  if (level === 'easy' && Math.random() < 0.62) {
    return toEngineMove(pool[Math.floor(Math.random() * pool.length)])
  }
  const depth = level === 'hard' ? 3 : level === 'medium' ? 2 : 1
  const limitMs = level === 'hard' ? 380 : 220
  return toEngineMove(bestMove(chess, depth, limitMs))
}
