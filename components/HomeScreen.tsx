'use client'

import Link from 'next/link'
import { lessons, puzzles } from '@/data/content'
import { useProgress } from '@/lib/progress'

export default function HomeScreen() {
  const { progress } = useProgress()
  const nextLesson = lessons.find((lesson) => !progress.lessons.includes(lesson.id)) ?? lessons[0]
  const nextPuzzle = puzzles.find((puzzle) => !progress.puzzles.includes(puzzle.id)) ?? puzzles[0]
  const started = progress.lessons.length > 0

  return (
    <>
      <h1>Learn chess from the beginning</h1>
      <p className="lede">
        Twenty short lessons, twelve easy puzzles, and a game against the computer.
        Big pieces, plain words, and a warning when you leave a piece hanging.
      </p>
      <div className="stack">
        <Link className="button primary" href={`/learn/${nextLesson.id}`}>
          {started ? 'Continue the lessons' : 'Start the lessons'}
        </Link>
        <Link className="button" href={`/puzzles/${nextPuzzle.id}`}>
          Try a puzzle
        </Link>
        <Link className="button" href="/play">
          Play the computer
        </Link>
      </div>
      <p className="progress-line">
        Lessons {progress.lessons.length} of {lessons.length}
        {' · '}
        Puzzles {progress.puzzles.length} of {puzzles.length}
      </p>
      <p className="muted">Tap a piece, then tap the square it should go to.</p>
    </>
  )
}
