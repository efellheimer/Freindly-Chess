import PuzzlePlayer from '@/components/PuzzlePlayer'
import { puzzles } from '@/data/content'

export function generateStaticParams() {
  return puzzles.map((puzzle) => ({ id: String(puzzle.id) }))
}

export const dynamicParams = false

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  return <PuzzlePlayer id={Number(id)} />
}
