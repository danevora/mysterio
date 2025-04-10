"use client";

import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { createGame } from "@/lib/games";
import { cn } from "@/lib/utils";
import { GameContent } from "@/types/game";
import { Star } from "lucide-react";
import { useState } from "react";

export default function FavoriteButton({
  gameContent,
}: {
  gameContent: GameContent;
}) {
  const [isHovered, setIsHovered] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const { toast } = useToast();

  const handleSave = async () => {
    setIsSaving(true);
    const { data, error } = await createGame(gameContent);
    setIsSaving(false);

    if (error) {
      toast({
        title: "Error saving game",
        description: error.message,
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Game saved!",
      description:
        "Your mystery game has been saved successfully. You can find it in your profile.",
    });

    setIsSaved(true);

    // Optionally redirect to the game page
    // router.push(`/games/${data?.id}`)
  };

  if (isSaved) {
    return null;
  }

  return (
    <Button
      variant="outline"
      className={cn(
        "relative overflow-hidden transition-all duration-300 ease-in-out",
        isHovered ? "w-36" : "w-12"
      )}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handleSave}
      disabled={isSaving}
    >
      <span
        className={cn(
          "absolute inset-0 flex items-center justify-center transition-all duration-300 ease-in-out",
          isHovered ? "opacity-0 scale-90" : "opacity-100 scale-100"
        )}
      >
        <Star className="h-4 w-4" />
      </span>
      <span
        className={cn(
          "absolute inset-0 flex items-center justify-center transition-all duration-300 ease-in-out",
          isHovered ? "opacity-100 translate-x-0" : "opacity-0 translate-x-4"
        )}
      >
        <Star className="h-4 w-4 mr-2" />
        Favorite
      </span>
    </Button>
  );
}
