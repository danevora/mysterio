"use client";

import { GenerationContent } from "@/components/generation/GenerationContent";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";
import { use } from "react";
import { manorGame } from "./manor";
import { cruiseGame } from "./cruise";

export default function GamePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const router = useRouter();

  if (id !== "manor" && id !== "cruise") {
    return (
      <div className="container mx-auto py-12">
        <div className="bg-destructive/10 text-destructive p-8 rounded-xl shadow-lg">
          <h2 className="text-lg font-semibold mb-2">Game Not Found</h2>
          <p>Game not found</p>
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

  const game = id === "manor" ? manorGame : cruiseGame;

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
      <GenerationContent gameContent={game} />
    </div>
  );
}
