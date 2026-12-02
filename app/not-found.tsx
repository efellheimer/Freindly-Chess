import Link from 'next/link'

export default function NotFound() {
  return (
    <>
      <h1>That page is not here</h1>
      <p>Try a lesson, a puzzle, or a game instead.</p>
      <p>
        <Link className="button primary" href="/">
          Back to the start
        </Link>
      </p>
    </>
  )
}
