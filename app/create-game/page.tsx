"use client"

import { GenerationInputs, GenerationContent } from "@/components/generation"
import { GameContent } from "@/types/game"
import { useState } from "react"

export default function CreateGame() {
  const [gameContent, setGameContent] = useState<GameContent | null>(null)
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8 text-primary text-center">Create Your Mystery</h1>
      <GenerationInputs
        setGameContent={(gameContent: GameContent | null) => setGameContent(gameContent)}
      />
      {gameContent && <GenerationContent gameContent={gameContent} />}
    </div>
  )
}
