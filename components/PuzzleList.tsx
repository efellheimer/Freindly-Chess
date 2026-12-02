'use client'

import Link from 'next/link'
import { puzzles } from '@/data/content'
import { useProgress } from '@/lib/progress'

export default function PuzzleList() {
  const { progress } = useProgress()
  return (
    <>
      <p className="kicker">Puzzles</p>
      <h1>Twelve easy puzzles</h1>
      <p className="lede">White to move. Each one has a hint if you want it.</p>
      <div className="list">
        {puzzles.map((puzzle) => {
          const done = progress.puzzles.includes(puzzle.id)
          return (
            <Link key={puzzle.id} href={`/puzzles/${puzzle.id}`}>
              <span className={done ? 'mark' : 'mark wait'} aria-hidden="true">
                {done ? '✓' : '○'}
              </span>
              <span>
                <span className="item-title">
                  {puzzle.id}. {puzzle.title}
                </span>
                <p className="item-blurb">{puzzle.prompt}</p>
              </span>
            </Link>
          )
        })}
      </div>
    </>
  )
}
