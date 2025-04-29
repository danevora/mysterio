"use client";

import { AuthCheck } from "@/components/AuthCheck";
import { supabase } from "@/lib/supabase";
import { useEffect, useState } from "react";
import { Game } from "@/types/game";
import { ColumnDef } from "@tanstack/react-table";
import { DataTable } from "@/components/ui/data-table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Eye, MoreHorizontal, Trash, Settings } from "lucide-react";
import { useRouter } from "next/navigation";
import { Credits } from "@/components/Credits";

export default function ProfilePage() {
  const [profileData, setProfileData] = useState<{
    id: string;
    username: string;
    favoritesCount: number;
    createdAt: Date;
    credits: number;
  }>({
    id: "",
    username: "",
    favoritesCount: 0,
    createdAt: new Date(),
    credits: 0,
  });
  const [games, setGames] = useState<Game[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  const columns: ColumnDef<Game>[] = [
    {
      accessorKey: "title",
      header: "Title",
    },
    {
      accessorKey: "playerCount",
      header: "Player Count",
    },
    {
      accessorKey: "createdAt",
      header: "Created At",
      cell: ({ row }) => {
        const date = new Date(row.original.createdAt);
        return date.toLocaleDateString("en-US", {
          year: "numeric",
          month: "long",
          day: "numeric",
        });
      },
    },
    {
      id: "actions",
      cell: ({ row }) => {
        const game = row.original;
        return (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="h-8 w-8 p-0">
                <span className="sr-only">Open menu</span>
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Actions</DropdownMenuLabel>
              <DropdownMenuItem
                onClick={() => router.push(`/games/${game.id}`)}
              >
                <Eye className="h-4 w-4" />
                View
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={async () => {
                  await supabase.from("games").delete().eq("id", game.id);
                  setGames(
                    games
                      .filter((g) => g.id !== game.id)
                      .sort(
                        (a, b) =>
                          new Date(b.createdAt).getTime() -
                          new Date(a.createdAt).getTime()
                      )
                  );
                  setProfileData({
                    ...profileData,
                    favoritesCount: profileData?.favoritesCount - 1,
                  });
                }}
              >
                <Trash className="h-4 w-4" />
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        );
      },
    },
  ];

  useEffect(() => {
    const fetchData = async () => {
      try {
        setError(null);
        const {
          data: { session },
          error: sessionError,
        } = await supabase.auth.getSession();

        if (sessionError) {
          throw new Error("Failed to load user session");
        }

        if (!session?.user) {
          throw new Error("No user session found");
        }

        const { data: profile, error: profileError } = await supabase
          .from("profiles")
          .select("id, username, created_at, credits")
          .eq("id", session.user.id)
          .single();

        if (profileError) {
          throw new Error("Failed to load profile data");
        }

        if (!profile) {
          throw new Error("Profile not found");
        }

        const { data: games, error: gamesError } = await supabase
          .from("games")
          .select("*")
          .eq("created_by", session.user.id);

        if (gamesError) {
          throw new Error("Failed to load games data");
        }

        // Map from snake_case to camelCase
        const mappedGames: Game[] = (games || [])
          .map((game) => ({
            id: game.id,
            title: game.title,
            createdBy: game.created_by,
            playerCount: game.player_count,
            gameContent: game.game_content,
            createdAt: game.created_at,
          }))
          .sort(
            (a, b) =>
              new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
          );

        setGames(mappedGames);

        setProfileData({
          id: profile.id,
          username: profile.username,
          favoritesCount: mappedGames.length,
          createdAt: new Date(profile.created_at),
          credits: profile.credits || 0,
        });
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "An unexpected error occurred"
        );
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  if (isLoading) {
    return (
      <AuthCheck>
        <div className="container mx-auto py-12">
          <h1 className="text-4xl font-bold mb-8 text-primary text-center">
            Profile
          </h1>
          <div className="flex items-center justify-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
          </div>
        </div>
      </AuthCheck>
    );
  }

  if (error) {
    return (
      <AuthCheck>
        <div className="container mx-auto py-12">
          <div className="bg-destructive/10 text-destructive p-8 rounded-xl shadow-lg">
            <h2 className="text-lg font-semibold mb-2">
              Error Loading Profile
            </h2>
            <p>{error}</p>
            <button
              onClick={() => window.location.reload()}
              className="mt-4 px-4 py-2 bg-card hover:bg-muted rounded-md transition-colors"
            >
              Try Again
            </button>
          </div>
        </div>
      </AuthCheck>
    );
  }

  if (!profileData) {
    return (
      <AuthCheck>
        <div className="container mx-auto py-12">
          <div className="bg-card p-8 rounded-xl shadow-lg">
            <p>No profile data available.</p>
          </div>
        </div>
      </AuthCheck>
    );
  }

  const joinDate = new Date(profileData.createdAt).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <AuthCheck>
      <div className="container mx-auto py-12">
        <div className="bg-card p-8 rounded-xl shadow-lg mb-8">
          <div className="flex justify-between items-start mb-6">
            <h2 className="text-2xl font-bold">Profile</h2>
            <Button
              variant="outline"
              size="sm"
              className="flex items-center gap-2"
              onClick={() => router.push("/settings")}
            >
              <Settings className="h-4 w-4" />
              Settings
            </Button>
          </div>
          <div className="grid grid-cols-4 gap-8">
            <div className="space-y-2">
              <h3 className="text-sm font-medium text-muted-foreground">
                Username
              </h3>
              <p className="text-2xl font-semibold">{profileData.username}</p>
            </div>
            <div className="space-y-2">
              <h3 className="text-sm font-medium text-muted-foreground">
                Member Since
              </h3>
              <p className="text-2xl font-semibold">{joinDate}</p>
            </div>
            <div className="space-y-2">
              <h3 className="text-sm font-medium text-muted-foreground">
                Saved Games
              </h3>
              <p className="text-2xl font-semibold">
                {profileData.favoritesCount}
              </p>
            </div>
            {profileData.id && (
              <Credits
                userId={profileData.id}
                currentCredits={profileData.credits}
              />
            )}
          </div>
        </div>
        <h2 className="text-2xl font-bold mb-4">Saved Games</h2>
        <DataTable columns={columns} data={games} />
      </div>
    </AuthCheck>
  );
}
