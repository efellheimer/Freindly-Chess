'use client'

import { useCallback, useEffect, useState } from 'react'

export type Progress = {
  lessons: number[]
  puzzles: number[]
}

const KEY = 'friendly-chess-progress'
export const LEVEL_KEY = 'friendly-chess-level'

const empty: Progress = { lessons: [], puzzles: [] }

export function loadProgress(): Progress {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return empty
    const parsed = JSON.parse(raw) as Partial<Progress>
    return {
      lessons: Array.isArray(parsed.lessons)
        ? parsed.lessons.filter((n): n is number => typeof n === 'number')
        : [],
      puzzles: Array.isArray(parsed.puzzles)
        ? parsed.puzzles.filter((n): n is number => typeof n === 'number')
        : [],
    }
  } catch {
    return empty
  }
}

function saveProgress(progress: Progress) {
  localStorage.setItem(KEY, JSON.stringify(progress))
}

export function useProgress() {
  const [progress, setProgress] = useState<Progress>(empty)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    setProgress(loadProgress())
    setReady(true)
  }, [])

  const markLesson = useCallback((id: number) => {
    setProgress((prev) => {
      if (prev.lessons.includes(id)) return prev
      const next = { ...prev, lessons: [...prev.lessons, id] }
      saveProgress(next)
      return next
    })
  }, [])

  const markPuzzle = useCallback((id: number) => {
    setProgress((prev) => {
      if (prev.puzzles.includes(id)) return prev
      const next = { ...prev, puzzles: [...prev.puzzles, id] }
      saveProgress(next)
      return next
    })
  }, [])

  return { progress, ready, markLesson, markPuzzle }
}
