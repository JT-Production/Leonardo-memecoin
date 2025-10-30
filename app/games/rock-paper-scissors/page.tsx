"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { saveGameScore, getPlayerStats } from "@/lib/game-storage"

type Choice = "rock" | "paper" | "scissors" | null

export default function RockPaperScissorsGame() {
  const [playerName, setPlayerName] = useState("")
  const [gameStarted, setGameStarted] = useState(false)
  const [playerChoice, setPlayerChoice] = useState<Choice>(null)
  const [aiChoice, setAiChoice] = useState<Choice>(null)
  const [result, setResult] = useState<"win" | "lose" | "draw" | null>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [wins, setWins] = useState(0)
  const [losses, setLosses] = useState(0)
  const [draws, setDraws] = useState(0)

  const handleStartGame = (e: React.FormEvent) => {
    e.preventDefault()
    if (playerName.trim()) {
      const stats = getPlayerStats(playerName)
      if (stats.rockPaperScissors) {
        setWins(stats.rockPaperScissors.wins)
        setLosses(stats.rockPaperScissors.losses)
        setDraws(stats.rockPaperScissors.draws || 0)
      }
      setGameStarted(true)
    }
  }

  const getAIChoice = (): Choice => {
    const choices: Choice[] = ["rock", "paper", "scissors"]
    return choices[Math.floor(Math.random() * choices.length)]
  }

  const determineWinner = (player: Choice, ai: Choice): "win" | "lose" | "draw" => {
    if (player === ai) return "draw"
    if (
      (player === "rock" && ai === "scissors") ||
      (player === "paper" && ai === "rock") ||
      (player === "scissors" && ai === "paper")
    ) {
      return "win"
    }
    return "lose"
  }

  const playGame = (choice: Choice) => {
    setPlayerChoice(choice)
    setIsPlaying(true)

    setTimeout(() => {
      const ai = getAIChoice()
      setAiChoice(ai)
      const gameResult = determineWinner(choice, ai)
      setResult(gameResult)
      setIsPlaying(false)

      let newWins = wins
      let newLosses = losses
      let newDraws = draws

      if (gameResult === "win") {
        newWins = wins + 1
        setWins(newWins)
      } else if (gameResult === "lose") {
        newLosses = losses + 1
        setLosses(newLosses)
      } else {
        newDraws = draws + 1
        setDraws(newDraws)
      }

      saveGameScore(playerName, "rock-paper-scissors", newWins, newLosses, newDraws)
    }, 1000)
  }

  const resetGame = () => {
    setPlayerName("")
    setGameStarted(false)
    setPlayerChoice(null)
    setAiChoice(null)
    setResult(null)
    setWins(0)
    setLosses(0)
    setDraws(0)
  }

  const getEmoji = (choice: Choice) => {
    switch (choice) {
      case "rock":
        return "🪨"
      case "paper":
        return "📄"
      case "scissors":
        return "✂️"
      default:
        return "❓"
    }
  }

  if (!gameStarted) {
    return (
      <main className="min-h-screen bg-background text-foreground flex items-center justify-center px-4">
        <div className="max-w-md w-full">
          <Link href="/" className="text-primary hover:text-secondary transition mb-8 inline-block">
            ← BACK TO HOME
          </Link>

          <div className="bg-card border-3 border-accent rounded-2xl p-8">
            <h1 className="comic-heading text-4xl md:text-5xl mb-2 text-secondary">ROCK PAPER SCISSORS</h1>
            <p className="text-muted-foreground mb-8">Enter your name to begin your journey</p>

            <form onSubmit={handleStartGame} className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-accent mb-2">YOUR NAME</label>
                <input
                  type="text"
                  value={playerName}
                  onChange={(e) => setPlayerName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full bg-background border-2 border-accent/50 rounded-lg px-4 py-3 text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary transition"
                  maxLength={20}
                />
              </div>

              <button type="submit" className="button-comic bg-accent hover:bg-accent/90 w-full">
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

        <div className="bg-card border-3 border-accent rounded-2xl p-8 mb-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <p className="text-muted-foreground text-sm">PLAYER</p>
              <h1 className="comic-heading text-3xl text-secondary">{playerName}</h1>
            </div>
            <div className="text-right">
              <p className="text-muted-foreground text-sm">RECORD</p>
              <p className="text-2xl font-bold text-accent">
                {wins}W - {losses}L - {draws}D
              </p>
            </div>
          </div>

          {/* Game Display */}
          <div className="grid grid-cols-2 gap-8 mb-12 text-center">
            <div>
              <p className="text-muted-foreground text-sm mb-2">YOU</p>
              <div className="text-8xl mb-2">{playerChoice ? getEmoji(playerChoice) : "❓"}</div>
              <p className="font-bold text-foreground capitalize">{playerChoice || "Waiting..."}</p>
            </div>
            <div>
              <p className="text-muted-foreground text-sm mb-2">AI</p>
              <div className="text-8xl mb-2">{aiChoice ? getEmoji(aiChoice) : "❓"}</div>
              <p className="font-bold text-foreground capitalize">{aiChoice || "Waiting..."}</p>
            </div>
          </div>

          {/* Result Message */}
          {result && (
            <div
              className={`text-center mb-8 p-4 rounded-lg border-2 ${
                result === "win"
                  ? "bg-green-500/20 border-green-500 text-green-400"
                  : result === "lose"
                    ? "bg-red-500/20 border-red-500 text-red-400"
                    : "bg-yellow-500/20 border-yellow-500 text-yellow-400"
              }`}
            >
              <p className="text-2xl font-bold">
                {result === "win" ? "YOU WIN! 🎉" : result === "lose" ? "YOU LOSE! 😢" : "IT'S A DRAW! 🤝"}
              </p>
            </div>
          )}

          {/* Game Buttons */}
          {!result && (
            <div className="grid grid-cols-3 gap-4 mb-8">
              <button
                onClick={() => playGame("rock")}
                disabled={isPlaying}
                className="button-comic disabled:opacity-50 disabled:cursor-not-allowed text-2xl"
              >
                🪨
              </button>
              <button
                onClick={() => playGame("paper")}
                disabled={isPlaying}
                className="button-comic disabled:opacity-50 disabled:cursor-not-allowed text-2xl"
              >
                📄
              </button>
              <button
                onClick={() => playGame("scissors")}
                disabled={isPlaying}
                className="button-comic disabled:opacity-50 disabled:cursor-not-allowed text-2xl"
              >
                ✂️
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
