'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Chess } from 'chess.js'
import { lessons } from '@/data/content'
import { useProgress } from '@/lib/progress'
import Board from './Board'
import Promotion from './Promotion'
import { useBoardInput } from './useBoardInput'

export default function LessonPlayer({ id }: { id: number }) {
  const lesson = lessons.find((item) => item.id === id)
  const router = useRouter()
  const { markLesson, progress } = useProgress()
  const [fen, setFen] = useState(lesson?.fen ?? lessons[0].fen)
  const [lastMove, setLastMove] = useState<{ from: string; to: string } | null>(null)
  const [note, setNote] = useState<string | null>(null)
  const [solved, setSolved] = useState(false)

  useEffect(() => {
    if (!lesson) return
    setFen(lesson.fen)
    setLastMove(null)
    setNote(null)
    setSolved(false)
    document.title = `${lesson.title} · Friendly Chess`
  }, [id, lesson])

  const input = useBoardInput(fen, (from, to, promotion) => {
    if (!lesson) return
    const next = new Chess(fen)
    let played
    try {
      played = next.move({ from, to, promotion })
    } catch {
      return
    }
    const key = `${from}${to}${promotion ?? ''}`
    setFen(next.fen())
    setLastMove({ from: played.from, to: played.to })
    if (lesson.tryMoves && lesson.tryMoves.length > 0) {
      if (lesson.tryMoves.includes(key)) {
        setNote(lesson.success ?? 'That is the move.')
        setSolved(true)
        markLesson(lesson.id)
      } else if (!lesson.tryMoves.includes(key)) {
        setNote('You can move the pieces to look around. Reset the board to set the lesson up again.')
      }
    }
  })

  if (!lesson) {
    return (
      <>
        <h1>That lesson is not here</h1>
        <Link className="button primary" href="/learn">
          All lessons
        </Link>
      </>
    )
  }

  const previous = lessons.find((item) => item.id === lesson.id - 1)
  const next = lessons.find((item) => item.id === lesson.id + 1)
  const coach = lesson.tryMoves?.map((move) => move.slice(2, 4)) ?? []
  const already = progress.lessons.includes(lesson.id)

  function reset() {
    if (!lesson) return
    setFen(lesson.fen)
    setLastMove(null)
    setNote(null)
  }

  function finish() {
    if (!lesson) return
    markLesson(lesson.id)
    router.push(next ? `/learn/${next.id}` : '/learn')
  }

  return (
    <>
      <p className="kicker">
        Lesson {lesson.id} of {lessons.length}
      </p>
      <h1>{lesson.title}</h1>
      <div className="paragraphs">
        {lesson.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
      {lesson.tryPrompt ? <p className="prompt">{lesson.tryPrompt}</p> : null}
      <Board
        fen={fen}
        selected={input.selected}
        onSquare={input.onSquare}
        lastMove={lastMove}
        coachSquares={solved ? [] : coach}
      />
      <p className="help muted">Tap a piece, then tap a square.</p>
      {note ? <div className={solved ? 'banner good' : 'banner hint'}>{note}</div> : null}
      {input.promo ? (
        <>
          <p className="prompt">Your pawn reached the last rank. What should it become?</p>
          <Promotion color={input.turn} onPick={input.choosePromo} />
        </>
      ) : null}
      <div className="actions">
        <button type="button" className="button" onClick={reset}>
          Reset board
        </button>
        {previous ? (
          <Link className="button" href={`/learn/${previous.id}`}>
            Previous
          </Link>
        ) : null}
        <button type="button" className="button primary" onClick={finish}>
          {next ? (solved || already || !lesson.tryMoves?.length ? 'Next lesson' : 'Got it') : 'Finish'}
        </button>
      </div>
    </>
  )
}
