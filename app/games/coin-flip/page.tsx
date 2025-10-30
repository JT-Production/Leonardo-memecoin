"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { saveGameScore, getPlayerStats } from "@/lib/game-storage"

export default function CoinFlipGame() {
  const [playerName, setPlayerName] = useState("")
  const [gameStarted, setGameStarted] = useState(false)
  const [playerChoice, setPlayerChoice] = useState<"heads" | "tails" | null>(null)
  const [result, setResult] = useState<"win" | "lose" | null>(null)
  const [isFlipping, setIsFlipping] = useState(false)
  const [wins, setWins] = useState(0)
  const [losses, setLosses] = useState(0)

  const handleStartGame = (e: React.FormEvent) => {
    e.preventDefault()
    if (playerName.trim()) {
      const stats = getPlayerStats(playerName)
      if (stats.coinFlip) {
        setWins(stats.coinFlip.wins)
        setLosses(stats.coinFlip.losses)
      }
      setGameStarted(true)
    }
  }

  const flipCoin = (choice: "heads" | "tails") => {
    setPlayerChoice(choice)
    setIsFlipping(true)
    setResult(null)

    setTimeout(() => {
      const coinResult = Math.random() < 0.5 ? "heads" : "tails"
      const isWin = coinResult === choice
      setResult(isWin ? "win" : "lose")
      setIsFlipping(false)

      const newWins = isWin ? wins + 1 : wins
      const newLosses = isWin ? losses : losses + 1

      setWins(newWins)
      setLosses(newLosses)

      saveGameScore(playerName, "coin-flip", newWins, newLosses)
    }, 1500)
  }

  const resetGame = () => {
    setPlayerName("")
    setGameStarted(false)
    setPlayerChoice(null)
    setResult(null)
    setWins(0)
    setLosses(0)
  }

  if (!gameStarted) {
    return (
      <main className="min-h-screen bg-background text-foreground flex items-center justify-center px-4">
        <div className="max-w-md w-full">
          <Link href="/" className="text-primary hover:text-secondary transition mb-8 inline-block">
            ← BACK TO HOME
          </Link>

          <div className="bg-card border-3 border-primary rounded-2xl p-8">
            <h1 className="comic-heading text-4xl md:text-5xl mb-2 text-secondary">COIN FLIP</h1>
            <p className="text-muted-foreground mb-8">Enter your name to begin your journey</p>

            <form onSubmit={handleStartGame} className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-primary mb-2">YOUR NAME</label>
                <input
                  type="text"
                  value={playerName}
                  onChange={(e) => setPlayerName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full bg-background border-2 border-primary/50 rounded-lg px-4 py-3 text-foreground placeholder-muted-foreground focus:outline-none focus:border-accent transition"
                  maxLength={20}
                />
              </div>

              <button type="submit" className="button-comic w-full">
                START GAME
              </button>
            </form>
          </div>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-background text-foreground py-8 px-4">
      <div className="max-w-2xl mx-auto">
        <Link href="/" className="text-primary hover:text-secondary transition mb-8 inline-block">
          ← BACK TO HOME
        </Link>

        <div className="bg-card border-3 border-primary rounded-2xl p-8 mb-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <p className="text-muted-foreground text-sm">PLAYER</p>
              <h1 className="comic-heading text-3xl text-secondary">{playerName}</h1>
            </div>
            <div className="text-right">
              <p className="text-muted-foreground text-sm">RECORD</p>
              <p className="text-2xl font-bold text-primary">
                {wins}W - {losses}L
              </p>
            </div>
          </div>

          {/* Coin Display */}
          <div className="flex justify-center mb-12">
            <div className={`text-9xl transition-transform duration-500 ${isFlipping ? "animate-spin" : ""}`}>
              {result === "win" ? "✅" : result === "lose" ? "❌" : "🪙"}
            </div>
          </div>

          {/* Result Message */}
          {result && (
            <div
              className={`text-center mb-8 p-4 rounded-lg border-2 ${
                result === "win"
                  ? "bg-green-500/20 border-green-500 text-green-400"
                  : "bg-red-500/20 border-red-500 text-red-400"
              }`}
            >
              <p className="text-2xl font-bold">{result === "win" ? "YOU WIN! 🎉" : "YOU LOSE! 😢"}</p>
            </div>
          )}

          {/* Game Buttons */}
          {!result && (
            <div className="grid grid-cols-2 gap-4 mb-8">
              <button
                onClick={() => flipCoin("heads")}
                disabled={isFlipping}
                className="button-comic disabled:opacity-50 disabled:cursor-not-allowed"
              >
                HEADS
              </button>
              <button
                onClick={() => flipCoin("tails")}
                disabled={isFlipping}
                className="button-comic bg-accent hover:bg-accent/90 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                TAILS
              </button>
            </div>
          )}

          {result && (
            <button onClick={() => setResult(null)} className="button-comic w-full mb-4">
              PLAY AGAIN
            </button>
          )}

          <button onClick={resetGame} className="button-comic bg-secondary hover:bg-secondary/90 w-full">
            CHANGE NAME
          </button>
        </div>
      </div>
    </main>
  )
}
