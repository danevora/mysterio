"use client"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { GameContent } from "@/types/game"
import DownloadGameButton from "./DownloadButton"
import FavoriteButton from "./FavoriteButton"

export function GenerationContent({ gameContent }: { gameContent: GameContent }) {
  return (
    <Tabs defaultValue="overview" className="mt-4">
      <div className="flex items-center justify-between">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="characters">Characters</TabsTrigger>
          <TabsTrigger value="announcement">Murder Announcement</TabsTrigger>
          <TabsTrigger value="evidence">Evidence</TabsTrigger>
          <TabsTrigger value="solution">Solution</TabsTrigger>
        </TabsList>
        <div className="flex items-center gap-2">
          <DownloadGameButton gameContent={gameContent} />
          <FavoriteButton gameContent={gameContent} />
        </div>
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
        {gameContent.characters.map((char, index) => (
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
                  {char.relationships.map((rel, i) => (
                    <li key={i}>{rel}</li>
                  ))}
                </ul>
                <p>
                  <strong>Alibi:</strong>
                </p>
                <ul>
                  <li>
                    <strong>Before Murder:</strong> {char.alibi.beforeMurder}
                  </li>
                  <li>
                    <strong>During Murder:</strong> {char.alibi.duringMurder}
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
                  {char.traits.map((trait, i) => (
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
                {gameContent.evidenceDescriptions.map((evidence: string, index: number) => (
                  <li key={index}>{evidence}</li>
                ))}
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
  )
}
