/* eslint-disable @typescript-eslint/no-explicit-any */
"use client"

import { GenerationInputs, GenerationContent } from "@/components/generation"
import { useState } from "react"

export default function Home() {
  const [gameContent, setGameContent] = useState<any>(null)
  return (
    <div className="container mx-auto p-4">
      <GenerationInputs
        setGameContent={(gameContent: any) => setGameContent(gameContent)}
      />
      {gameContent && <GenerationContent gameContent={gameContent} />}
    </div>
  )
}
