/* eslint-disable @typescript-eslint/no-explicit-any */
"use client"

import { GenerationInputs, GenerationContent } from "@/components/generation"
import { GameContent } from "@/types/game"
import { useState } from "react"

export default function Home() {
  const [gameContent, setGameContent] = useState<GameContent | null>(null)
  return (
    <div className="container mx-auto p-4">
      <GenerationInputs
        setGameContent={(gameContent: GameContent) => setGameContent(gameContent)}
      />
      {gameContent && <GenerationContent gameContent={gameContent} />}
    </div>
  )
}
