import LessonPlayer from '@/components/LessonPlayer'
import { lessons } from '@/data/content'

export function generateStaticParams() {
  return lessons.map((lesson) => ({ id: String(lesson.id) }))
}

export const dynamicParams = false

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  return <LessonPlayer id={Number(id)} />
}
