"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { supabase } from "@/lib/supabase";

export default function JoinGame() {
  const [roomCode, setRoomCode] = useState("");
  const [username, setUsername] = useState("");
  const router = useRouter();

  useEffect(() => {
    const getUsername = async () => {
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
      setUsername(profile.username);
    };
    getUsername();
  }, []);

  const handleJoin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (roomCode && username) {
      router.push(
        `/play/${roomCode}?name=${encodeURIComponent(username)}&role=player`
      );
    }
  };

  const handleRoomCodeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.toUpperCase();
    if (value.length <= 4 && /^[A-Z]*$/.test(value)) {
      setRoomCode(value);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <Card className="max-w-md mx-auto p-6">
        <h1 className="text-2xl font-bold mb-6">Join a Game</h1>
        <form onSubmit={handleJoin} className="space-y-4">
          <div>
            <label
              htmlFor="roomCode"
              className="block text-sm font-medium mb-1"
            >
              Room Code
            </label>
            <Input
              id="roomCode"
              type="text"
              value={roomCode}
              onChange={handleRoomCodeChange}
              placeholder="Enter 4-digit code (e.g., WRDF)"
              className="uppercase"
              maxLength={4}
              required
            />
          </div>
          <Button type="submit" className="w-full">
            Join Game
          </Button>
        </form>
      </Card>
    </div>
  );
}
