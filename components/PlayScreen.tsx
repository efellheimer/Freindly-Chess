'use client'

import { useEffect, useRef, useState } from 'react'
import { Chess } from 'chess.js'
import { chooseMove, type Level } from '@/lib/engine'
import { hangingWarning } from '@/lib/hanging'
import { LEVEL_KEY } from '@/lib/progress'
import Board from './Board'
import Promotion from './Promotion'
import { useBoardInput } from './useBoardInput'

const START = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1'

type Entry = { fen: string; san: string | null; from?: string; to?: string }

const LEVELS: { id: Level; label: string; help: string }[] = [
  { id: 'easy', label: 'Easy', help: 'Lots of mistakes. A good place to start.' },
  { id: 'medium', label: 'Medium', help: 'Thinks a little. Still misses things.' },
  { id: 'hard', label: 'Hard', help: 'Thinks further ahead.' },
]

function formatMoves(sans: string[]) {
  const parts: string[] = []
  for (let i = 0; i < sans.length; i += 2) {
    const number = i / 2 + 1
    parts.push(sans[i + 1] ? `${number}. ${sans[i]} ${sans[i + 1]}` : `${number}. ${sans[i]}`)
  }
  return parts.join('   ')
}

export default function PlayScreen() {
  const [history, setHistory] = useState<Entry[]>([{ fen: START, san: null }])
  const [level, setLevel] = useState<Level>('easy')
  const [warning, setWarning] = useState<string | null>(null)
  const [thinking, setThinking] = useState(false)
  const levelRef = useRef(level)
  const gen = useRef(0)
  const timer = useRef<number | null>(null)
  const warnRef = useRef<HTMLDivElement>(null)
  levelRef.current = level

  const current = history[history.length - 1]
  const chess = new Chess(current.fen)
  const gameOver = chess.isGameOver()
  const yourTurn = chess.turn() === 'w' && !gameOver && !thinking && !warning

  useEffect(() => {
    const saved = localStorage.getItem(LEVEL_KEY)
    if (saved === 'easy' || saved === 'medium' || saved === 'hard') setLevel(saved)
    document.title = 'Play · Friendly Chess'
  }, [])

  useEffect(() => {
    return () => {
      gen.current += 1
      if (timer.current) window.clearTimeout(timer.current)
    }
  }, [])

  useEffect(() => {
    if (warning) warnRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
  }, [warning])

  function cancelThink() {
    gen.current += 1
    if (timer.current) window.clearTimeout(timer.current)
    setThinking(false)
  }

  function scheduleComputer(fen: string) {
    const ticket = ++gen.current
    setThinking(true)
    timer.current = window.setTimeout(() => {
      if (ticket !== gen.current) return
      const move = chooseMove(fen, levelRef.current)
      if (!move) {
        setThinking(false)
        return
      }
      const next = new Chess(fen)
      let played
      try {
        played = next.move(move)
      } catch {
        setThinking(false)
        return
      }
      setHistory((items) => [
        ...items,
        { fen: next.fen(), san: played.san, from: played.from, to: played.to },
      ])
      setThinking(false)
    }, 420)
  }

  const input = useBoardInput(
    current.fen,
    (from, to, promotion) => {
      if (!yourTurn) return
      const next = new Chess(current.fen)
      let played
      try {
        played = next.move({ from, to, promotion })
      } catch {
        return
      }
      const fen = next.fen()
      setHistory((items) => [...items, { fen, san: played.san, from: played.from, to: played.to }])
      if (next.isGameOver()) {
        setWarning(null)
        return
      }
      const warn = hangingWarning(fen)
      if (warn) {
        setWarning(warn)
        return
      }
      setWarning(null)
      scheduleComputer(fen)
    },
    !yourTurn,
  )

  function takeBack() {
    cancelThink()
    const steps = warning || chess.turn() === 'b' ? 1 : 2
    setWarning(null)
    setHistory((items) => (items.length <= 1 ? items : items.slice(0, Math.max(1, items.length - steps))))
  }

  function newGame() {
    cancelThink()
    setWarning(null)
    setHistory([{ fen: START, san: null }])
  }

  function playAnyway() {
    setWarning(null)
    scheduleComputer(current.fen)
  }

  function pickLevel(next: Level) {
    setLevel(next)
    localStorage.setItem(LEVEL_KEY, next)
  }

  const sans = history.map((entry) => entry.san).filter((san): san is string => Boolean(san))
  const levelHelp = LEVELS.find((item) => item.id === level)?.help
  let status = 'Your turn. You play White.'
  if (chess.isCheckmate()) {
    status = chess.turn() === 'w'
      ? 'Checkmate. The computer wins. Start a new game when you are ready.'
      : 'Checkmate. You won.'
  } else if (chess.isStalemate()) {
    status = 'Stalemate. The king is not in check, but there is no legal move. The game is a draw.'
  } else if (chess.isDraw()) {
    status = 'This game is a draw.'
  } else if (thinking) {
    status = 'Black is thinking.'
  } else if (warning) {
    status = 'This move leaves a piece hanging.'
  } else if (chess.inCheck()) {
    status = 'Your king is in check. Move him out, take the attacker, or block the line.'
  }

  const last = current.from && current.to ? { from: current.from, to: current.to } : null

  return (
    <>
      <p className="kicker">Play</p>
      <h1>Play the computer</h1>
      <p className="lede">You are White. Pick how strong the computer should be.</p>
      <div className="levels" role="group" aria-label="Computer strength">
        {LEVELS.map((item) => (
          <button
            key={item.id}
            type="button"
            className={item.id === level ? 'level on' : 'level'}
            aria-pressed={item.id === level}
            onClick={() => pickLevel(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>
      <p className="muted">{levelHelp}</p>
      <Board
        fen={current.fen}
        selected={input.selected}
        onSquare={input.onSquare}
        lastMove={last}
        disabled={!yourTurn}
      />
      {warning ? null : (
        <p className="prompt" role="status">
          {status}
        </p>
      )}
      {warning ? (
        <div className="banner warn" ref={warnRef} role="status">
          <strong>This move leaves a piece hanging.</strong>
          <p>{warning}</p>
          <div className="actions">
            <button type="button" className="button primary" onClick={takeBack}>
              Take the move back
            </button>
            <button type="button" className="button" onClick={playAnyway}>
              Play it anyway
            </button>
          </div>
        </div>
      ) : null}
      {input.promo && yourTurn ? (
        <>
          <p className="prompt">Your pawn reached the last rank. What should it become?</p>
          <Promotion color="w" onPick={input.choosePromo} />
        </>
      ) : null}
      {sans.length > 0 ? <p className="moves">{formatMoves(sans)}</p> : <p className="moves">No moves yet.</p>}
      <div className="actions">
        <button type="button" className="button" onClick={takeBack} disabled={history.length <= 1 && !warning}>
          Take back
        </button>
        <button type="button" className="button primary" onClick={newGame}>
          New game
        </button>
      </div>
    </>
  )
}
