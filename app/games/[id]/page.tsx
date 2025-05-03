"use client";

import { Button } from "@/components/ui/button";
import { GenerationContent } from "@/components/generation/GenerationContent";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";
import { useEffect, useState, use } from "react";
import { ArrowLeft } from "lucide-react";
import { Game } from "@/types/game";
import DownloadGameButton from "@/components/generation/DownloadButton";
import { HostGameButton } from "@/components/HostGameButton";

export default function GamePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const router = useRouter();
  const [game, setGame] = useState<Game | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadGame = async () => {
      try {
        setError(null);
        const { data: gameData, error: gameError } = await supabase
          .from("games")
          .select("*")
          .eq("id", id)
          .single();

        if (gameError) {
          throw new Error("Failed to load game data");
        }

        if (!gameData) {
          throw new Error("Game not found");
        }

        setGame({
          id: gameData.id,
          title: gameData.title,
          createdBy: gameData.created_by,
          playerCount: gameData.player_count,
          gameContent: gameData.game_content,
          createdAt: gameData.created_at,
        });
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "An unexpected error occurred"
        );
      } finally {
        setIsLoading(false);
      }
    };

    loadGame();
  }, [id]);

  if (isLoading) {
    return (
      <div className="container mx-auto py-12">
        <div className="flex items-center justify-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
        </div>
      </div>
    );
  }

  if (error || !game) {
    return (
      <div className="container mx-auto py-12">
        <div className="bg-destructive/10 text-destructive p-8 rounded-xl shadow-lg">
          <h2 className="text-lg font-semibold mb-2">Error Loading Game</h2>
          <p>{error || "Game not found"}</p>
          <Button
            onClick={() => router.back()}
            className="mt-4"
            variant="secondary"
          >
            Go Back
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto py-12">
      <div className="mb-8 flex items-center justify-between">
        <Button
          onClick={() => router.back()}
          variant="ghost"
          className="flex items-center gap-2"
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </Button>
        <h1 className="text-2xl font-bold">{game.title}</h1>
        <div className="w-[100px]"></div> {/* Spacer for centering */}
      </div>
      <GenerationContent
        gameContent={game.gameContent}
        actionButtons={
          <div className="flex items-center gap-2">
            <DownloadGameButton gameContent={game.gameContent} />
            <HostGameButton gameId={game.id} />
          </div>
        }
      />
    </div>
  );
}
