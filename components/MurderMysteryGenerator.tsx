/* eslint-disable @typescript-eslint/no-explicit-any */
"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Skeleton } from "@/components/ui/skeleton"
import { ThemeToggle } from "./ThemeToggle"
import { Download } from "lucide-react"
import { cn } from "@/lib/utils"
import downloadGame from "@/lib/downloadGame"

export default function MurderMysteryGenerator() {
  const [theme, setTheme] = useState<string>("")
  const [players, setPlayers] = useState<number>(5)
  const [isGenerating, setIsGenerating] = useState<boolean>(false)
  const [gameContent, setGameContent] = useState<any>(null)
  const [isHovered, setIsHovered] = useState(false)

  const handleGenerate = async () => {
    setGameContent(null)
    setIsGenerating(true)

    try {
      const cleanedTheme =
        theme.trim() ||
        "A fun theme of your choice - be creative and make it interesting!"

      const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"
      const response = await fetch(`${apiUrl}/generate-game`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ theme: cleanedTheme, playerCount: players }),
      })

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
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-bold mb-4">
          Murder Mystery Game Generator
        </h1>
        <ThemeToggle />
      </div>
      <div className="space-y-4 mb-4">
        <div>
          <Label htmlFor="theme" className="mb-2 block font-semibold">
            Game Theme
          </Label>
          <Input
            id="theme"
            type="text"
            placeholder="Enter the game theme (e.g., Aztec empire, space station)"
            value={theme}
            onChange={(e) => setTheme(e.target.value)}
            className="w-full"
          />
        </div>

        <div>
          <Label htmlFor="players" className="mb-2 block font-semibold">
            Number of Players
          </Label>
          <Select
            onValueChange={(value) => setPlayers(Number(value))}
            defaultValue={String(players)}
          >
            <SelectTrigger id="players" className="w-full">
              <SelectValue placeholder="Select the number of players" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectLabel>Players</SelectLabel>
                {[3, 4, 5, 6, 7, 8].map((playerCount) => (
                  <SelectItem key={playerCount} value={String(playerCount)}>
                    {playerCount}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>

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
          <div className="flex items-center justify-between">
            <TabsList>
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="characters">Characters</TabsTrigger>
              <TabsTrigger value="announcement">
                Murder Announcement
              </TabsTrigger>
              <TabsTrigger value="evidence">Evidence</TabsTrigger>
              <TabsTrigger value="solution">Solution</TabsTrigger>
            </TabsList>
            <Button
              variant="outline"
              className={cn(
                "relative overflow-hidden transition-all duration-300 ease-in-out",
                isHovered ? "w-36" : "w-12"
              )}
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              onClick={() => downloadGame(gameContent)}
            >
              <span
                className={cn(
                  "absolute inset-0 flex items-center justify-center transition-all duration-300 ease-in-out",
                  isHovered ? "opacity-0 scale-90" : "opacity-100 scale-100"
                )}
              >
                <Download className="h-4 w-4" />
              </span>
              <span
                className={cn(
                  "absolute inset-0 flex items-center justify-center transition-all duration-300 ease-in-out",
                  isHovered
                    ? "opacity-100 translate-x-0"
                    : "opacity-0 translate-x-4"
                )}
              >
                <Download className="h-4 w-4 mr-2" />
                Download
              </span>
            </Button>
          </div>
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
          <TabsContent value="announcement">
            <Card>
              <CardHeader>
                <CardTitle>Murder Announcement</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  {gameContent.murderAnnouncementScript}
                </CardDescription>
              </CardContent>
            </Card>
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
