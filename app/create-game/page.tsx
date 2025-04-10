"use client";

import { GenerationInputs, GenerationContent } from "@/components/generation";
import { GameContent } from "@/types/game";
import { useState } from "react";
import { AuthCheck } from "@/components/AuthCheck";
import DownloadGameButton from "@/components/generation/DownloadButton";
import FavoriteButton from "@/components/generation/FavoriteButton";

export default function CreateGamePage() {
  const [gameContent, setGameContent] = useState<GameContent | null>(null);
  return (
    <AuthCheck>
      <div className="container mx-auto py-12">
        <h1 className="text-4xl font-bold mb-8 text-primary text-center">
          Create Your Mystery
        </h1>
        <GenerationInputs
          setGameContent={(gameContent: GameContent | null) =>
            setGameContent(gameContent)
          }
        />
        {gameContent && (
          <GenerationContent
            gameContent={gameContent}
            actionButtons={
              <div className="flex items-center gap-2">
                <DownloadGameButton gameContent={gameContent} />
                <FavoriteButton gameContent={gameContent} />
              </div>
            }
          />
        )}
      </div>
    </AuthCheck>
  );
}
