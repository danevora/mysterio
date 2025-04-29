"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import { GameContent } from "@/types/game";
import { Book } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { checkAndDeductCredits } from "@/lib/credits";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/lib/supabase";

export function GenerationInputs({
  setGameContent,
}: {
  setGameContent: (gameContent: GameContent | null) => void;
}) {
  const [theme, setTheme] = useState<string>("");
  const [players, setPlayers] = useState<number>(5);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [isHovered, setIsHovered] = useState(false);

  const router = useRouter();
  const { toast } = useToast();

  const handleGenerate = async () => {
    setGameContent(null);
    setIsGenerating(true);

    try {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) {
        toast({
          title: "Error",
          description: "You must be logged in to generate games.",
          variant: "destructive",
        });
        return;
      }

      const hasCredits = await checkAndDeductCredits(user.id);
      if (!hasCredits) {
        toast({
          title: "Insufficient Credits",
          description: "Please purchase more credits to generate games.",
          variant: "destructive",
        });
        router.push("/profile");
        return;
      }

      const cleanedTheme =
        theme.trim() ||
        "A fun theme of your choice - be creative and make it interesting!";

      const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
      const response = await fetch(`${apiUrl}/generate-game`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ theme: cleanedTheme, playerCount: players }),
      });

      if (!response.ok) {
        throw new Error("Failed to generate the game.");
      }

      const data = await response.json();
      setGameContent(data);
    } catch (error) {
      console.error("Error generating the game:", error);
      alert("Failed to generate the game. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div>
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
                {[4, 5, 6, 7, 8, 9, 10, 11, 12].map((playerCount) => (
                  <SelectItem key={playerCount} value={String(playerCount)}>
                    {playerCount}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>

        <div className="flex space-x-4">
          <Button onClick={handleGenerate} disabled={isGenerating}>
            {isGenerating ? "Generating..." : "Generate Game"}
          </Button>
          <Link href="/how-to-play" className="inline-block mb-6">
            <Button
              variant="outline"
              className={cn(
                "relative overflow-hidden transition-all duration-300 ease-in-out",
                isHovered ? "w-36" : "w-12"
              )}
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
            >
              <span
                className={cn(
                  "absolute inset-0 flex items-center justify-center transition-all duration-300 ease-in-out",
                  isHovered ? "opacity-0 scale-90" : "opacity-100 scale-100"
                )}
              >
                <Book className="h-4 w-4" />
              </span>
              <span
                className={cn(
                  "absolute inset-0 flex items-center justify-center transition-all duration-300 ease-in-out",
                  isHovered
                    ? "opacity-100 translate-x-0"
                    : "opacity-0 -translate-x-4"
                )}
              >
                <Book className="h-4 w-4 mr-2" />
                How to Play
              </span>
            </Button>
          </Link>
        </div>
      </div>

      {isGenerating && (
        <div className="space-y-4 mt-4">
          <Skeleton className="h-4 w-[250px]" />
          <Skeleton className="h-4 w-[200px]" />
          <Skeleton className="h-4 w-[300px]" />
        </div>
      )}
    </div>
  );
}
