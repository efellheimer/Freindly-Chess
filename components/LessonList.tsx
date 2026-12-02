'use client'

import Link from 'next/link'
import { lessons } from '@/data/content'
import { useProgress } from '@/lib/progress'

export default function LessonList() {
  const { progress } = useProgress()
  return (
    <>
      <p className="kicker">Learn</p>
      <h1>Twenty short lessons</h1>
      <p className="lede">Start at the board. Finish with a simple plan. Each one is about a minute.</p>
      <div className="list">
        {lessons.map((lesson) => {
          const done = progress.lessons.includes(lesson.id)
          return (
            <Link key={lesson.id} href={`/learn/${lesson.id}`}>
              <span className={done ? 'mark' : 'mark wait'} aria-hidden="true">
                {done ? '✓' : '○'}
              </span>
              <span>
                <span className="item-title">
                  {lesson.id}. {lesson.title}
                </span>
                <p className="item-blurb">{lesson.blurb}</p>
              </span>
            </Link>
          )
        })}
      </div>
    </>
  )
}
