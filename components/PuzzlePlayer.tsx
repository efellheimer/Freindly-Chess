'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Chess } from 'chess.js'
import { puzzles } from '@/data/content'
import { useProgress } from '@/lib/progress'
import Board from './Board'
import Promotion from './Promotion'
import { useBoardInput } from './useBoardInput'

export default function PuzzlePlayer({ id }: { id: number }) {
  const puzzle = puzzles.find((item) => item.id === id)
  const { markPuzzle, progress } = useProgress()
  const [fen, setFen] = useState(puzzle?.fen ?? puzzles[0].fen)
  const [lastMove, setLastMove] = useState<{ from: string; to: string } | null>(null)
  const [note, setNote] = useState<string | null>(null)
  const [good, setGood] = useState(false)
  const [showHint, setShowHint] = useState(false)

  useEffect(() => {
    if (!puzzle) return
    setFen(puzzle.fen)
    setLastMove(null)
    setNote(null)
    setGood(false)
    setShowHint(false)
    document.title = `${puzzle.title} · Friendly Chess`
  }, [id, puzzle])

  const input = useBoardInput(
    fen,
    (from, to, promotion) => {
      if (!puzzle || good) return
      const key = `${from}${to}${promotion ?? ''}`
      if (puzzle.solutions.includes(key)) {
        const next = new Chess(fen)
        const played = next.move({ from, to, promotion })
        setFen(next.fen())
        setLastMove({ from: played.from, to: played.to })
        setNote(puzzle.success)
        setGood(true)
        markPuzzle(puzzle.id)
        return
      }
      setNote(puzzle.replies?.[key] ?? 'Not quite. Look again and try a different move.')
      setGood(false)
    },
    good,
  )

  if (!puzzle) {
    return (
      <>
        <h1>That puzzle is not here</h1>
        <Link className="button primary" href="/puzzles">
          All puzzles
        </Link>
      </>
    )
  }

  const next = puzzles.find((item) => item.id === puzzle.id + 1)
  const hintSquare = showHint ? puzzle.solutions[0].slice(0, 2) : null
  const already = progress.puzzles.includes(puzzle.id)

  function reset() {
    if (!puzzle) return
    setFen(puzzle.fen)
    setLastMove(null)
    setNote(null)
    setGood(false)
    setShowHint(false)
  }

  return (
    <>
      <p className="kicker">
        Puzzle {puzzle.id} of {puzzles.length}
      </p>
      <h1>{puzzle.title}</h1>
      <p className="prompt">{puzzle.prompt}</p>
      {already && !good ? <p className="muted">You already solved this one. You can try it again.</p> : null}
      <Board
        fen={fen}
        selected={input.selected}
        onSquare={input.onSquare}
        lastMove={lastMove}
        coachSquares={hintSquare && !good ? [hintSquare] : []}
        disabled={good}
      />
      <p className="help muted">Tap a piece, then tap a square.</p>
      {note ? <div className={good ? 'banner good' : 'banner hint'}>{note}</div> : null}
      {showHint && !good ? <div className="banner hint">{puzzle.hint}</div> : null}
      {input.promo && !good ? (
        <>
          <p className="prompt">Your pawn reached the last rank. What should it become?</p>
          <Promotion color={input.turn} onPick={input.choosePromo} />
        </>
      ) : null}
      <div className="actions">
        <button type="button" className="button" onClick={reset}>
          Reset
        </button>
        {!good ? (
          <button type="button" className="button" onClick={() => setShowHint(true)}>
            Show hint
          </button>
        ) : null}
        {good && next ? (
          <Link className="button primary" href={`/puzzles/${next.id}`}>
            Next puzzle
          </Link>
        ) : null}
        {good && !next ? (
          <Link className="button primary" href="/play">
            Play the computer
          </Link>
        ) : null}
        <Link className="button ghost" href="/puzzles">
          All puzzles
        </Link>
      </div>
    </>
  )
}
