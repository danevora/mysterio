/* eslint-disable @typescript-eslint/no-explicit-any */
"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Skeleton } from "@/components/ui/skeleton"

export default function MurderMysteryGenerator() {
  const [theme, setTheme] = useState<string>("")
  const [players, setPlayers] = useState<number>(5)
  const [isGenerating, setIsGenerating] = useState<boolean>(false)
  const [gameContent, setGameContent] = useState<any>(null)

  const handleGenerate = async () => {
    setGameContent(null)
    setIsGenerating(true)

    const isLocal = false

    try {
      const cleanedTheme =
        theme.trim() ||
        "a fun theme of your choice (Luigi's mansion, a masquerade, alien birthday party, etc.)"
      const response = await fetch(
        isLocal ? "http://localhost:5000/generate-game" : "something else",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ theme: cleanedTheme, playerCount: players }),
        }
      )

      if (!response.ok) {
        throw new Error("Failed to generate the game.")
      }

      const data = await response.json()
      setGameContent(data)
    } catch (error) {
      console.error("Error generating the game:", error)
      alert("Failed to generate the game. Please try again.")
    } finally {
      setIsGenerating(false)
    }
  }

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Murder Mystery Game Generator</h1>
      <div className="mb-4">
        <Input
          type="text"
          placeholder="Enter the game theme (e.g., Aztec empire, space station)"
          value={theme}
          onChange={(e) => setTheme(e.target.value)}
          className="mb-2 w-full"
        />
        <Input
          type="number"
          placeholder="Enter number of players"
          value={players}
          min={3}
          max={8}
          onChange={(e) => setPlayers(Number(e.target.value))}
          className="mb-2 w-full"
        />
        <Button onClick={handleGenerate} disabled={isGenerating}>
          {isGenerating ? "Generating..." : "Generate Game"}
        </Button>
      </div>

      {isGenerating && (
        <div className="space-y-4 mt-4">
          <Skeleton className="h-4 w-[250px]" />
          <Skeleton className="h-4 w-[200px]" />
          <Skeleton className="h-4 w-[300px]" />
        </div>
      )}

      {gameContent && (
        <Tabs defaultValue="overview" className="mt-4">
          <TabsList>
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="characters">Characters</TabsTrigger>
            <TabsTrigger value="evidence">Evidence</TabsTrigger>
            <TabsTrigger value="solution">Solution</TabsTrigger>
          </TabsList>
          <TabsContent value="overview">
            <Card>
              <CardHeader>
                <CardTitle>{gameContent.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  {gameContent.hostIntroductionScript}
                </CardDescription>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="characters">
            {gameContent.characters.map((char: any, index: number) => (
              <Card key={index} className="mb-4">
                <CardHeader>
                  <CardTitle>{char.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>
                    <p>
                      <strong>Background:</strong> {char.background}
                    </p>
                    <p>
                      <strong>Relationships:</strong>
                    </p>
                    <ul>
                      {char.relationships.map((rel: string, i: number) => (
                        <li key={i}>{rel}</li>
                      ))}
                    </ul>
                    <p>
                      <strong>Alibi:</strong>
                    </p>
                    <ul>
                      <li>
                        <strong>Before Murder:</strong>{" "}
                        {char.alibi.beforeMurder}
                      </li>
                      <li>
                        <strong>During Murder:</strong>{" "}
                        {char.alibi.duringMurder}
                      </li>
                      <li>
                        <strong>After Murder:</strong> {char.alibi.afterMurder}
                      </li>
                    </ul>
                    <p>
                      <strong>Corroborates:</strong>{" "}
                      {char.corroborates.length > 0
                        ? char.corroborates.join(", ")
                        : "None"}
                    </p>
                    <p>
                      <strong>Traits:</strong>
                    </p>
                    <ul>
                      {char.traits.map((trait: string, i: number) => (
                        <li key={i}>{trait}</li>
                      ))}
                    </ul>
                    <p>
                      <strong>Objectives:</strong>
                    </p>
                    <ul>
                      {char.objectives.map((objective: string, i: number) => (
                        <li key={i}>{objective}</li>
                      ))}
                    </ul>
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </TabsContent>
          <TabsContent value="evidence">
            <Card>
              <CardHeader>
                <CardTitle>Evidence</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  <ul>
                    {gameContent.evidenceDescriptions.map(
                      (evidence: string, index: number) => (
                        <li key={index}>{evidence}</li>
                      )
                    )}
                  </ul>
                </CardDescription>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="solution">
            <Card>
              <CardHeader>
                <CardTitle>Solution</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>{gameContent.solutionScript}</CardDescription>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      )}
    </div>
  )
}
