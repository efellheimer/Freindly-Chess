import { Chess } from 'chess.js'
import { lessons, puzzles } from '../data/content'
import { hangingWarning } from '../lib/hanging'
import { chooseMove } from '../lib/engine'

function fail(message: string): never {
  throw new Error(message)
}

if (lessons.length !== 20) fail(`expected 20 lessons, got ${lessons.length}`)
if (puzzles.length !== 12) fail(`expected 12 puzzles, got ${puzzles.length}`)

for (const lesson of lessons) {
  let chess: Chess
  try {
    chess = new Chess(lesson.fen)
  } catch (error) {
    fail(`lesson ${lesson.id} fen rejected: ${lesson.fen} (${error})`)
  }
  if (lesson.id === 16 && !chess.isStalemate()) fail('lesson 16 should be stalemate')
  for (const move of lesson.tryMoves ?? []) {
    const from = move.slice(0, 2)
    const to = move.slice(2, 4)
    const promotion = move.slice(4) || undefined
    const trial = new Chess(lesson.fen)
    try {
      trial.move({ from, to, promotion })
    } catch {
      fail(`lesson ${lesson.id} try move ${move} is illegal in ${lesson.fen}. Legal: ${chess.moves().join(', ')}`)
    }
    if (lesson.id === 12 && !trial.isCheckmate()) fail('lesson 12 try should be mate')
    if (lesson.id === 19 && !trial.isCheckmate()) fail('lesson 19 try should be mate')
  }
}

for (const puzzle of puzzles) {
  let chess: Chess
  try {
    chess = new Chess(puzzle.fen)
  } catch (error) {
    fail(`puzzle ${puzzle.id} fen rejected: ${puzzle.fen} (${error})`)
  }
  if (chess.turn() !== 'w') fail(`puzzle ${puzzle.id} should be white to move`)
  const legal = new Set(chess.moves({ verbose: true }).map((move) => move.from + move.to + (move.promotion ?? '')))
  for (const solution of puzzle.solutions) {
    if (!legal.has(solution)) {
      fail(`puzzle ${puzzle.id} solution ${solution} not legal. Legal: ${[...legal].join(', ')}`)
    }
    const trial = new Chess(puzzle.fen)
    trial.move({
      from: solution.slice(0, 2),
      to: solution.slice(2, 4),
      promotion: solution.slice(4) || undefined,
    })
    if (puzzle.mate && !trial.isCheckmate()) fail(`puzzle ${puzzle.id} solution ${solution} is not mate`)
  }
  console.log(
    `puzzle ${puzzle.id}: ${puzzle.solutions.join(' or ')} among ${[...legal].join(', ')}`,
  )
}

const stalemate = new Chess(puzzles[10].fen)
stalemate.move({ from: 'c2', to: 'c7' })
if (!stalemate.isStalemate()) fail('puzzle 11 Qc7 should be stalemate')

const freeRook = new Chess(puzzles[11].fen)
freeRook.move({ from: 'b2', to: 'a3' })
if (freeRook.get('a3')?.type !== 'b') fail('puzzle 12 should leave the bishop on a3')
if (freeRook.get('a3')?.color !== 'w') fail('puzzle 12 capture failed')

const freeQueen = hangingWarning('4k3/8/8/1p6/Q7/8/8/4K3 b - - 0 1')
if (!freeQueen || !freeQueen.includes('hanging') || !freeQueen.includes('a4') || !freeQueen.includes('nothing is protecting')) {
  fail(`free queen warning missing: ${freeQueen}`)
}

const badTrade = hangingWarning('4k3/8/8/5p2/4Q3/8/5N2/4K3 b - - 0 1')
if (!badTrade || !badTrade.includes('queen') || !badTrade.includes('e4')) {
  fail(`bad trade warning missing: ${badTrade}`)
}

const fairTrade = hangingWarning('4k3/8/8/5p2/4P3/3P4/8/4K3 b - - 0 1')
if (fairTrade) fail(`fair pawn trade should not warn: ${fairTrade}`)

const mateMove = chooseMove(puzzles[2].fen, 'medium')
if (!mateMove || mateMove.from + mateMove.to !== 'e1e7') {
  fail(`engine missed mate: ${JSON.stringify(mateMove)}`)
}

const grab = chooseMove('4k3/8/8/1p6/Q7/8/8/4K3 b - - 0 1', 'hard')
if (!grab || grab.from + grab.to !== 'b5a4') fail(`engine left a queen: ${JSON.stringify(grab)}`)

const started = Date.now()
const opening = chooseMove('rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1', 'hard')
const elapsed = Date.now() - started
if (!opening) fail('engine returned no opening move')
const opener = new Chess('rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1')
opener.move(opening)
console.log(`hard reply ${opening.from}${opening.to} in ${elapsed}ms`)
if (elapsed > 800) fail(`hard move too slow: ${elapsed}ms`)

console.log('All lesson, puzzle, hanging, and engine checks passed.')
