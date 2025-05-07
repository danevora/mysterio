"use client";

import { use } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { GameProvider, useGame, GamePhase } from "@/lib/gameContext";
import { ArrowLeft, Copy, Users } from "lucide-react";

function GameRoom() {
  const { gameState, isHost, setReady, nextPhase, socket } = useGame();

  if (!gameState) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  const renderPhaseContent = () => {
    switch (gameState.phase) {
      case GamePhase.LOBBY:
        return (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">Lobby</h2>
              <div className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                <span>{Object.keys(gameState.players).length} players</span>
              </div>
            </div>
            <div className="grid gap-4">
              {Object.entries(gameState.players).map(([id, player]) => (
                <Card
                  key={id}
                  className="p-4 flex items-center justify-between"
                >
                  <div className="flex items-center gap-2">
                    <span>{player.name}</span>
                    {player.isHost && (
                      <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full">
                        Host
                      </span>
                    )}
                  </div>
                  {player.isReady ? (
                    <span className="text-green-500">Ready</span>
                  ) : (
                    <span className="text-yellow-500">Not Ready</span>
                  )}
                </Card>
              ))}
            </div>
            <Button
              onClick={setReady}
              className="w-full"
              variant={
                gameState.players[socket?.id ?? ""]?.isReady
                  ? "outline"
                  : "default"
              }
            >
              {gameState.players[socket?.id ?? ""]?.isReady
                ? "Unready"
                : "Ready"}
            </Button>
            {isHost && (
              <Button
                onClick={nextPhase}
                className="w-full"
                disabled={
                  !Object.values(gameState.players).every((p) => p.isReady)
                }
              >
                Start Game
              </Button>
            )}
          </div>
        );

      // Add other game phases here...
      default:
        return (
          <div>
            <h2 className="text-xl font-semibold">{gameState.phase}</h2>
            <p>This phase is under development</p>
          </div>
        );
    }
  };

  return <div className="space-y-6">{renderPhaseContent()}</div>;
}

export default function PlayPage({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  const { code } = use(params);
  const router = useRouter();
  const searchParams = useSearchParams();

  const playerName = searchParams.get("name") || "Anonymous";
  const isHost = searchParams.get("role") === "host";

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
        <div className="flex items-center gap-4">
          <h1 className="text-2xl font-bold">Game Room: {code}</h1>
          <Button
            variant="outline"
            className="flex items-center gap-2"
            onClick={() => {
              navigator.clipboard.writeText(code);
            }}
          >
            <Copy className="h-4 w-4" />
            Copy Room Code
          </Button>
        </div>
        <div className="w-[100px]"></div>
      </div>
      <GameProvider gameId={code} playerName={playerName} isHost={isHost}>
        <GameRoom />
      </GameProvider>
    </div>
  );
}
