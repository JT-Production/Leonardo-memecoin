export interface GameScore {
  id: string
  playerName: string
  game: "coin-flip" | "rock-paper-scissors"
  wins: number
  losses: number
  draws?: number
  timestamp: number
}

const STORAGE_KEY = "leonardo_game_scores"

export function getGameScores(): GameScore[] {
  if (typeof window === "undefined") return []
  try {
    const data = localStorage.getItem(STORAGE_KEY)
    return data ? JSON.parse(data) : []
  } catch {
    return []
  }
}

export function saveGameScore(
  playerName: string,
  game: "coin-flip" | "rock-paper-scissors",
  wins: number,
  losses: number,
  draws = 0,
): GameScore {
  const scores = getGameScores()
  const existingScore = scores.find((s) => s.playerName.toLowerCase() === playerName.toLowerCase() && s.game === game)

  if (existingScore) {
    existingScore.wins += wins
    existingScore.losses += losses
    existingScore.draws = (existingScore.draws || 0) + draws
    existingScore.timestamp = Date.now()
  } else {
    const newScore: GameScore = {
      id: `${playerName}-${game}-${Date.now()}`,
      playerName,
      game,
      wins,
      losses,
      draws,
      timestamp: Date.now(),
    }
    scores.push(newScore)
  }

  if (typeof window !== "undefined") {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(scores))
  }

  return existingScore || scores[scores.length - 1]
}

export function getLeaderboard(limit = 10): GameScore[] {
  const scores = getGameScores()
  return scores
    .sort((a, b) => {
      const aWinRate = a.wins / (a.wins + a.losses || 1)
      const bWinRate = b.wins / (b.wins + b.losses || 1)
      return bWinRate - aWinRate || b.wins - a.wins
    })
    .slice(0, limit)
}

export function getPlayerStats(playerName: string): {
  coinFlip: GameScore | null
  rockPaperScissors: GameScore | null
} {
  const scores = getGameScores()
  return {
    coinFlip:
      scores.find((s) => s.playerName.toLowerCase() === playerName.toLowerCase() && s.game === "coin-flip") || null,
    rockPaperScissors:
      scores.find((s) => s.playerName.toLowerCase() === playerName.toLowerCase() && s.game === "rock-paper-scissors") ||
      null,
  }
}
