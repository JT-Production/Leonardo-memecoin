"use client"

import { useState, useEffect } from "react"
import { getLeaderboard } from "@/lib/game-storage"
import type { GameScore } from "@/lib/game-storage"

export default function Home() {
  const [copied, setCopied] = useState(false)
  const [leaderboard, setLeaderboard] = useState<GameScore[]>([])
  const contractAddress = "DNDizpEQH7G5jEg9EEPmGnKNM1GB8W3oeuaVBND6pump"

  useEffect(() => {
    setLeaderboard(getLeaderboard(5))
  }, [])

  const copyToClipboard = () => {
    navigator.clipboard.writeText(contractAddress)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const characters = [
    {
      id: 1,
      name: "Happy Leonardo",
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/avatar1-xZZhrRD8SB1BEbVk4pDcDWZb7ZfH2l.jpg",
      description: "The cheerful side of chaos",
    },
    {
      id: 2,
      name: "Smoking Leonardo",
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/avatar2-WTJAERm6WFa9FLwSZm0ZCj9TrBaAmF.jpg",
      description: "When the vibes hit different",
    },
    {
      id: 3,
      name: "Sad Leonardo",
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/avatar3-cQiS2HuXBowgsm5yfu2PSjFz9bO1JQ.jpg",
      description: "Feeling the weight of the world",
    },
    {
      id: 4,
      name: "Drooling Leonardo",
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/avatar4.jpg-muznWJix3mBWZyfm42dXsPVFkv1KhW.png",
      description: "Pure unfiltered chaos",
    },
    {
      id: 5,
      name: "Lorde Industries",
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/imgg-KYg66f8osp0OP00GVSzZssOZEQKFgU.jpg",
      description: "The ultimate power move",
    },
  ]

  return (
    <main className="min-h-screen bg-background text-foreground overflow-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-background/95 backdrop-blur border-b border-border">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="text-3xl font-bold text-primary">🔥</div>
            <span className="text-xl font-bold text-primary">LEONARDO</span>
          </div>
          <div className="hidden md:flex gap-8 items-center">
            <a href="#origin" className="hover:text-primary transition">
              ORIGIN
            </a>
            <a href="#characters" className="hover:text-primary transition">
              CHARACTERS
            </a>
            <a href="#tokenomics" className="hover:text-primary transition">
              TOKENOMICS
            </a>
            <a href="#roadmap" className="hover:text-primary transition">
              ROADMAP
            </a>
          </div>
          <a
            href="https://pump.fun/coin/DNDizpEQH7G5jEg9EEPmGnKNM1GB8W3oeuaVBND6pump"
            target="_blank"
            rel="noopener noreferrer"
            className="button-comic"
          >
            BUY NOW
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-primary rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-6xl mx-auto relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="comic-heading text-5xl md:text-7xl mb-6 text-white">
                FLAMING
                <br />
                LEONARDO
              </h1>
              <p className="text-xl md:text-2xl text-secondary font-bold mb-4">The OG 4chan Meme on Solana</p>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                From the depths of /s4s/ in 2014, Flaming Leonardo emerges to burn through the old guard of meme
                culture. Creative destruction. Pure chaos. Pure meme energy.
              </p>
              <div className="flex gap-4 flex-wrap">
                <a
                  href="https://pump.fun/coin/DNDizpEQH7G5jEg9EEPmGnKNM1GB8W3oeuaVBND6pump"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="button-comic"
                >
                  BUY $LEONARDO
                </a>
                <a
                  href="https://dexscreener.com/solana/9gdue1dmpeucpeww78qcswxbuulotdwgv7unwxxbcjy6"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="button-comic bg-accent hover:bg-accent/90"
                >
                  CHART
                </a>
              </div>
            </div>
            <div className="relative h-96 md:h-full">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl blur-2xl"></div>
              <div className="relative bg-gradient-to-br from-primary/10 to-accent/10 rounded-2xl p-8 border-2 border-primary/50 flex items-center justify-center h-full overflow-hidden">
                <img
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/avatar1-xZZhrRD8SB1BEbVk4pDcDWZb7ZfH2l.jpg"
                  alt="Flaming Leonardo"
                  className="w-full h-full object-contain drop-shadow-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Wavy Divider */}
      <div className="wavy-divider"></div>

      {/* Origin Story Section */}
      <section id="origin" className="py-20 px-4 bg-gradient-to-b from-background to-card">
        <div className="max-w-6xl mx-auto">
          <h2 className="comic-heading text-5xl md:text-6xl mb-12 text-center text-secondary">THE 4CHAN ORIGIN</h2>

          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div className="bg-card border-2 border-primary/50 rounded-xl p-8">
              <p className="text-lg leading-relaxed mb-6">
                <span className="text-primary font-bold">December 21st, 2014.</span> A bold mission emerged from /s4s/:
                "introducing a new 4chan meme to replace Pepe and Wojak because they have been ruined by normies:
                Flaming Leonardo"
              </p>
              <p className="text-lg leading-relaxed mb-6">
                Leonardo wasn't just another meme. He represented{" "}
                <span className="text-secondary font-bold">creative destruction</span> — the necessary chaos that births
                innovation in meme culture.
              </p>
              <p className="text-lg leading-relaxed">
                His signature move? The face-peeling gesture. A metaphor for stripping away tired, overused formats and
                building something new from the ashes.
              </p>
            </div>

            <div className="space-y-6">
              <div className="bg-gradient-to-r from-primary/20 to-accent/20 border-2 border-primary/50 rounded-xl p-6">
                <h3 className="text-2xl font-bold text-secondary mb-3">🔥 The Legend</h3>
                <p className="text-muted-foreground">
                  An orange demon with yellow horns and a mischievous grin that would become iconic in imageboard
                  history.
                </p>
              </div>
              <div className="bg-gradient-to-r from-accent/20 to-primary/20 border-2 border-accent/50 rounded-xl p-6">
                <h3 className="text-2xl font-bold text-secondary mb-3">💥 The Mission</h3>
                <p className="text-muted-foreground">
                  Counter-response to Pepe and Wojak oversaturation. Leonardo represented something different — chaotic,
                  fiery, revolutionary.
                </p>
              </div>
              <div className="bg-gradient-to-r from-secondary/20 to-primary/20 border-2 border-secondary/50 rounded-xl p-6">
                <h3 className="text-2xl font-bold text-secondary mb-3">🎨 The Symbol</h3>
                <p className="text-muted-foreground">
                  A symbol of anti-establishment meme energy. A reminder that no format is sacred and internet culture
                  constantly evolves.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Wavy Divider */}
      <div className="wavy-divider"></div>

      <section id="characters" className="py-20 px-4 bg-gradient-to-b from-background via-card to-background">
        <div className="max-w-6xl mx-auto">
          <h2 className="comic-heading text-5xl md:text-6xl mb-4 text-center text-secondary">LEONARDO MOODS</h2>
          <p className="text-center text-muted-foreground text-lg mb-12">
            Every emotion. Every vibe. Every version of the legend.
          </p>

          {/* Scrollable Character Container */}
          <div className="relative">
            <div className="overflow-x-auto pb-4 scrollbar-hide">
              <div className="flex gap-6 min-w-min px-4">
                {characters.map((character) => (
                  <div
                    key={character.id}
                    className="flex-shrink-0 w-80 bg-card border-3 border-primary/50 rounded-2xl overflow-hidden hover:border-accent hover:scale-105 transition-all duration-300 shadow-xl"
                  >
                    {/* Character Image Container */}
                    <div className="relative h-96 bg-gradient-to-br from-primary/20 to-accent/20 overflow-hidden flex items-center justify-center">
                      <img
                        src={character.image || "/placeholder.svg"}
                        alt={character.name}
                        className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent"></div>
                    </div>

                    {/* Character Info */}
                    <div className="p-6">
                      <h3 className="text-2xl font-bold text-secondary mb-2">{character.name}</h3>
                      <p className="text-muted-foreground text-sm">{character.description}</p>
                      <div className="mt-4 pt-4 border-t border-primary/30">
                        <button className="w-full button-comic text-sm">USE THIS VIBE</button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Scroll Indicator */}
            <div className="absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none">
              <div className="text-primary text-3xl animate-bounce">→</div>
            </div>
          </div>

          {/* Character Stats */}
          <div className="grid md:grid-cols-5 gap-4 mt-16">
            {characters.map((character, index) => (
              <div
                key={character.id}
                className="bg-gradient-to-br from-primary/10 to-accent/10 border-2 border-primary/30 rounded-lg p-4 text-center hover:border-accent transition"
              >
                <div className="text-3xl font-bold text-secondary mb-2">{index + 1}</div>
                <p className="text-sm font-bold text-foreground">{character.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Wavy Divider */}
      <div className="wavy-divider"></div>

      <section className="py-20 px-4 bg-gradient-to-b from-background via-card to-background">
        <div className="max-w-4xl mx-auto">
          <h2 className="comic-heading text-5xl md:text-6xl mb-12 text-center text-secondary">THE 4CHAN ORIGIN</h2>

          {/* Main 4chan Thread Container */}
          <div className="border-4 border-primary rounded-2xl overflow-hidden bg-card shadow-2xl">
            {/* Thread Header */}
            <div className="bg-gradient-to-r from-primary/20 to-accent/20 border-b-4 border-primary px-6 py-4">
              <p className="text-primary font-bold text-lg">Anonymous Sun 21 Dec 2014 06:22:32 No. 2901355</p>
              <p className="text-secondary font-bold mt-2">
                introducing a new 4chan meme to replace Pepe and Wojak because they have been ruined by normies: Flaming
                Leonardo
              </p>
            </div>

            {/* Original Post */}
            <div className="p-8 border-b-4 border-primary/30">
              <div className="grid md:grid-cols-4 gap-6 mb-6">
                <div className="md:col-span-1">
                  <div className="bg-gradient-to-br from-primary/30 to-accent/30 rounded-lg p-4 border-2 border-primary/50 aspect-square flex items-center justify-center">
                    <div className="text-6xl">🔥</div>
                  </div>
                </div>
                <div className="md:col-span-3 space-y-4">
                  <div className="bg-background rounded-lg p-4 border-2 border-primary/30">
                    <p className="text-green-400 font-mono text-sm mb-2">{"> Anonymous No. 2901364"}</p>
                    <p className="text-green-400 font-mono text-sm">{">>2901355"}</p>
                    <p className="text-green-400 font-mono text-sm">fantastic fives</p>
                  </div>
                  <div className="bg-background rounded-lg p-4 border-2 border-primary/30">
                    <p className="text-green-400 font-mono text-sm mb-2">{"> Magma Admin Tabitha No. 2901371"}</p>
                    <p className="text-green-400 font-mono text-sm">{">>2901355"}</p>
                    <p className="text-green-400 font-mono text-sm">{">55"}</p>
                    <p className="text-green-400 font-mono text-sm">Nice.</p>
                  </div>
                </div>
              </div>

              <div className="bg-background rounded-lg p-6 border-2 border-primary/30 mb-6">
                <p className="text-foreground leading-relaxed mb-4">
                  <span className="text-secondary font-bold">Flaming Leonardo</span> emerged from the depths of /s4s/
                  board on December 21st, 2014. The thread that started it all proposed a bold mission:
                </p>
                <p className="text-secondary italic font-bold mb-4">
                  "introducing a new 4chan meme to replace Pepe and Wojak because they have been ruined by normies:
                  Flaming Leonardo"
                </p>
                <p className="text-foreground leading-relaxed">
                  What followed was a legendary thread of community discussion, meme variations, and the birth of an
                  icon that would transcend imageboards and eventually find its way to the blockchain.
                </p>
              </div>
            </div>

            {/* Thread Replies */}
            <div className="space-y-4 p-8">
              <div className="bg-background rounded-lg p-4 border-l-4 border-primary hover:border-accent transition">
                <p className="text-primary font-bold text-sm mb-2">Anonymous No.2901375</p>
                <p className="text-foreground italic mb-2">"I like it OP, but what's his angle?"</p>
                <p className="text-foreground italic mb-2">
                  "He doesn't look like he feels, so what does he do? What makes him a 'May May'?"
                </p>
                <p className="text-foreground italic">
                  "Tell me why flaming leonardo should be america's next top may may."
                </p>
              </div>

              <div className="bg-background rounded-lg p-4 border-l-4 border-accent hover:border-primary transition">
                <p className="text-accent font-bold text-sm mb-2">Anonymous No.2901388</p>
                <p className="text-foreground italic">
                  "He looks like he has kind of a light schadenfreude look on his face"
                </p>
              </div>

              <div className="bg-background rounded-lg p-4 border-l-4 border-primary hover:border-accent transition">
                <p className="text-primary font-bold text-sm mb-2">Anonymous No.2901400</p>
                <p className="text-foreground italic">"Sad Angleman has your back, Leo"</p>
              </div>

              <div className="bg-background rounded-lg p-4 border-l-4 border-accent hover:border-primary transition">
                <p className="text-accent font-bold text-sm mb-2">Anonymous No.2901409</p>
                <p className="text-foreground italic">
                  "sometimes leonardo gets feels from all the misery and cruelty in the world"
                </p>
              </div>

              <div className="bg-background rounded-lg p-4 border-l-4 border-primary hover:border-accent transition">
                <p className="text-primary font-bold text-sm mb-2">Anonymous No.2901412</p>
                <p className="text-foreground italic">"Cheer up, man"</p>
              </div>

              <div className="bg-background rounded-lg p-4 border-l-4 border-accent hover:border-primary transition">
                <p className="text-accent font-bold text-sm mb-2">Anonymous No.2901419</p>
                <div className="space-y-1 text-foreground italic text-sm">
                  <p>Fantastic</p>
                  <p>Fives</p>
                  <p className="mt-2">It's like dubs but better!</p>
                  <p className="mt-2">Zesty Zeros</p>
                  <p>Outstanding Ones</p>
                  <p>Terrific Twos</p>
                  <p>Tasty Threes</p>
                  <p>Fabulous Fours</p>
                  <p>Fantastic Fives</p>
                </div>
              </div>

              <div className="bg-background rounded-lg p-4 border-l-4 border-primary hover:border-accent transition">
                <p className="text-primary font-bold text-sm mb-2">Anonymous No.2901420</p>
                <p className="text-foreground italic">"then he smokes dank weed and everything is okay again !"</p>
              </div>
            </div>

            {/* Thread Footer */}
            <div className="bg-gradient-to-r from-primary/10 to-accent/10 border-t-4 border-primary px-6 py-4 text-center">
              <p className="text-muted-foreground text-sm italic">
                Archived from the original thread on /s4s/ - December 21, 2014
              </p>
            </div>
          </div>

          {/* Legend Info Cards */}
          <div className="grid md:grid-cols-3 gap-6 mt-12">
            <div className="bg-gradient-to-br from-primary/20 to-accent/20 border-3 border-primary rounded-xl p-6 hover:scale-105 transition">
              <h3 className="text-2xl font-bold text-secondary mb-3">The Birth</h3>
              <p className="text-muted-foreground">
                A single post on /s4s/ sparked a revolution. Leonardo wasn't just another meme—he was a statement.
              </p>
            </div>
            <div className="bg-gradient-to-br from-accent/20 to-primary/20 border-3 border-accent rounded-xl p-6 hover:scale-105 transition">
              <h3 className="text-2xl font-bold text-secondary mb-3">The Community</h3>
              <p className="text-muted-foreground">
                Hundreds of replies, variations, and discussions. The community embraced Leonardo as the anti-normie
                meme.
              </p>
            </div>
            <div className="bg-gradient-to-br from-secondary/20 to-primary/20 border-3 border-secondary rounded-xl p-6 hover:scale-105 transition">
              <h3 className="text-2xl font-bold text-secondary mb-3">The Legacy</h3>
              <p className="text-muted-foreground">
                From /s4s/ to Solana. Leonardo's journey proves that true meme culture never dies—it evolves.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Wavy Divider */}
      <div className="wavy-divider"></div>

      {/* Tokenomics Section */}
      <section id="tokenomics" className="py-20 px-4 bg-background">
        <div className="max-w-6xl mx-auto">
          <h2 className="comic-heading text-5xl md:text-6xl mb-12 text-center text-primary">TOKENOMICS</h2>

          <div className="grid md:grid-cols-4 gap-6 mb-12">
            <div className="bg-card border-3 border-primary rounded-xl p-8 text-center hover:scale-105 transition">
              <div className="text-5xl font-bold text-secondary mb-2">1T</div>
              <p className="text-muted-foreground font-bold">TOTAL SUPPLY</p>
            </div>
            <div className="bg-card border-3 border-accent rounded-xl p-8 text-center hover:scale-105 transition">
              <div className="text-5xl font-bold text-secondary mb-2">100%</div>
              <p className="text-muted-foreground font-bold">LP BURNED</p>
            </div>
            <div className="bg-card border-3 border-primary rounded-xl p-8 text-center hover:scale-105 transition">
              <div className="text-5xl font-bold text-secondary mb-2">0%</div>
              <p className="text-muted-foreground font-bold">TAX</p>
            </div>
            <div className="bg-card border-3 border-accent rounded-xl p-8 text-center hover:scale-105 transition">
              <div className="text-5xl font-bold text-secondary mb-2">∞</div>
              <p className="text-muted-foreground font-bold">CHAOS</p>
            </div>
          </div>

          <div className="bg-gradient-to-r from-primary/10 to-accent/10 border-3 border-primary/50 rounded-xl p-8 text-center">
            <p className="text-lg text-muted-foreground mb-4">
              No taxes. No rugs. No bullshit. Just pure meme energy on the Solana blockchain.
            </p>
            <p className="text-sm text-muted-foreground">
              $LEONARDO is a meme coin with no intrinsic value or expectation of financial return. There is no formal
              team or roadmap. The coin is completely useless for entertainment purposes only.
            </p>
          </div>
        </div>
      </section>

      {/* Wavy Divider */}
      <div className="wavy-divider"></div>

      {/* Contract Section */}
      <section className="py-20 px-4 bg-card">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-8 text-primary">CONTRACT ADDRESS</h2>
          <div className="bg-background border-2 border-primary/50 rounded-xl p-6 mb-6">
            <p className="text-sm text-muted-foreground mb-3">Solana</p>
            <p className="font-mono text-sm md:text-base break-all text-secondary mb-4">{contractAddress}</p>
            <button onClick={copyToClipboard} className="button-comic w-full">
              {copied ? "✓ COPIED!" : "COPY ADDRESS"}
            </button>
          </div>

          <div className="flex gap-4 justify-center flex-wrap">
            <a href="https://x.com/flamingleonardo" target="_blank" rel="noopener noreferrer" className="button-comic">
              𝕏 TWITTER
            </a>
            <a
              href="https://pump.fun/coin/DNDizpEQH7G5jEg9EEPmGnKNM1GB8W3oeuaVBND6pump"
              target="_blank"
              rel="noopener noreferrer"
              className="button-comic"
            >
              📈 PUMP.FUN
            </a>
            <a
              href="https://dexscreener.com/solana/9gdue1dmpeucpeww78qcswxbuulotdwgv7unwxxbcjy6"
              target="_blank"
              rel="noopener noreferrer"
              className="button-comic"
            >
              📊 DEXSCREENER
            </a>
          </div>
        </div>
      </section>

      {/* Wavy Divider */}
      <div className="wavy-divider"></div>

      {/* Games Section */}
      <section className="py-20 px-4 bg-gradient-to-b from-background via-card to-background">
        <div className="max-w-6xl mx-auto">
          <h2 className="comic-heading text-5xl md:text-6xl mb-4 text-center text-secondary">PLAY & EARN</h2>
          <p className="text-center text-muted-foreground text-lg mb-12">
            Test your luck and skill. Climb the leaderboard. Become a legend.
          </p>

          {/* Games Grid */}
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            {/* Coin Flip Game */}
            <a
              href="/games/coin-flip"
              className="group bg-card border-3 border-primary rounded-2xl overflow-hidden hover:border-accent hover:scale-105 transition-all duration-300 shadow-xl"
            >
              <div className="relative h-64 bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center overflow-hidden">
                <div className="text-8xl group-hover:scale-125 transition-transform duration-300">🪙</div>
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent"></div>
              </div>
              <div className="p-8">
                <h3 className="text-3xl font-bold text-secondary mb-3">COIN FLIP</h3>
                <p className="text-muted-foreground mb-6">
                  Call heads or tails. 50/50 odds. Pure chaos. Can you beat the odds?
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-primary">PLAY NOW</span>
                  <span className="text-2xl group-hover:translate-x-2 transition-transform">→</span>
                </div>
              </div>
            </a>

            {/* Rock Paper Scissors Game */}
            <a
              href="/games/rock-paper-scissors"
              className="group bg-card border-3 border-accent rounded-2xl overflow-hidden hover:border-primary hover:scale-105 transition-all duration-300 shadow-xl"
            >
              <div className="relative h-64 bg-gradient-to-br from-accent/20 to-primary/20 flex items-center justify-center overflow-hidden">
                <div className="text-8xl group-hover:scale-125 transition-transform duration-300">✂️</div>
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent"></div>
              </div>
              <div className="p-8">
                <h3 className="text-3xl font-bold text-secondary mb-3">ROCK PAPER SCISSORS</h3>
                <p className="text-muted-foreground mb-6">
                  The classic game. Outsmart the AI. Prove your strategic genius.
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-accent">PLAY NOW</span>
                  <span className="text-2xl group-hover:translate-x-2 transition-transform">→</span>
                </div>
              </div>
            </a>
          </div>

          {/* Leaderboard Section */}
          <div className="bg-gradient-to-r from-primary/10 to-accent/10 border-3 border-primary/50 rounded-2xl p-8">
            <h3 className="comic-heading text-3xl md:text-4xl mb-8 text-secondary">LEADERBOARD</h3>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b-2 border-primary/50">
                    <th className="text-left py-4 px-4 text-primary font-bold">RANK</th>
                    <th className="text-left py-4 px-4 text-primary font-bold">PLAYER</th>
                    <th className="text-left py-4 px-4 text-primary font-bold">GAME</th>
                    <th className="text-right py-4 px-4 text-primary font-bold">SCORE</th>
                  </tr>
                </thead>
                <tbody>
                  {leaderboard.length > 0 ? (
                    leaderboard.map((entry, index) => (
                      <tr key={entry.id} className="border-b border-primary/30 hover:bg-primary/10 transition">
                        <td className="py-4 px-4 text-secondary font-bold">{index + 1}</td>
                        <td className="py-4 px-4 text-foreground">{entry.playerName}</td>
                        <td className="py-4 px-4 text-accent font-bold capitalize">
                          {entry.game === "coin-flip" ? "Coin Flip" : "Rock Paper Scissors"}
                        </td>
                        <td className="py-4 px-4 text-right text-secondary font-bold">
                          {entry.wins} Wins
                          {entry.draws ? ` - ${entry.draws} Draws` : ""}
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={4} className="py-8 px-4 text-center text-muted-foreground">
                        No scores yet. Be the first to play!
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            <div className="mt-8 text-center">
              <p className="text-muted-foreground mb-4">Play games and climb the leaderboard!</p>
              <a href="/games/coin-flip" className="button-comic inline-block">
                START PLAYING
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Wavy Divider */}
      <div className="wavy-divider"></div>

      {/* Roadmap Section */}
      <section id="roadmap" className="py-20 px-4 bg-background">
        <div className="max-w-4xl mx-auto">
          <h2 className="comic-heading text-5xl md:text-6xl mb-12 text-center text-secondary">ROADMAP</h2>

          <div className="space-y-6">
            <div className="bg-card border-3 border-primary rounded-xl p-8 hover:scale-105 transition">
              <div className="flex items-start gap-4">
                <div className="text-4xl font-bold text-primary min-w-fit">PHASE 1</div>
                <div>
                  <h3 className="text-2xl font-bold text-secondary mb-2">The Awakening</h3>
                  <p className="text-muted-foreground">Launch on Solana. Build community. Spread the chaos.</p>
                </div>
              </div>
            </div>

            <div className="bg-card border-3 border-accent rounded-xl p-8 hover:scale-105 transition">
              <div className="flex items-start gap-4">
                <div className="text-4xl font-bold text-accent min-w-fit">PHASE 2</div>
                <div>
                  <h3 className="text-2xl font-bold text-secondary mb-2">Vibe & HODL</h3>
                  <p className="text-muted-foreground">Community growth. Meme takeover. Cultural dominance.</p>
                </div>
              </div>
            </div>

            <div className="bg-card border-3 border-primary rounded-xl p-8 hover:scale-105 transition">
              <div className="flex items-start gap-4">
                <div className="text-4xl font-bold text-primary min-w-fit">PHASE 3</div>
                <div>
                  <h3 className="text-2xl font-bold text-secondary mb-2">Meme Takeover</h3>
                  <p className="text-muted-foreground">
                    Leonardo becomes the new standard. The revolution is complete.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Wavy Divider */}
      <div className="wavy-divider"></div>

      {/* Footer */}
      <footer className="py-12 px-4 bg-card border-t border-border">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-muted-foreground mb-4">
            © 2025 Flaming Leonardo. A meme coin from the internet, for the internet.
          </p>
          <p className="text-xs text-muted-foreground/50">
            $LEONARDO is a meme coin with no intrinsic value or expectation of financial return. There is no formal team
            or roadmap. The coin is completely useless for entertainment purposes only.
          </p>
          <div className="mt-8 flex gap-4 justify-center">
            <a
              href="https://x.com/flamingleonardo"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:text-secondary transition"
            >
              Twitter
            </a>
            <a
              href="https://pump.fun/coin/DNDizpEQH7G5jEg9EEPmGnKNM1GB8W3oeuaVBND6pump"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:text-secondary transition"
            >
              Pump.fun
            </a>
            <a
              href="https://dexscreener.com/solana/9gdue1dmpeucpeww78qcswxbuulotdwgv7unwxxbcjy6"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:text-secondary transition"
            >
              DexScreener
            </a>
          </div>
        </div>
      </footer>
    </main>
  )
}
