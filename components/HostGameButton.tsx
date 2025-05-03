"use client";

import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { generateRoomCode } from "@/lib/utils";
import { supabase } from "@/lib/supabase";
import { useEffect, useState } from "react";

interface HostGameButtonProps {
  gameId: string;
}

export function HostGameButton({ gameId }: HostGameButtonProps) {
  const router = useRouter();
  const [username, setUsername] = useState("");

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

  const handleHost = () => {
    const roomCode = generateRoomCode();
    router.push(
      `/play/${roomCode}?gameId=${gameId}&name=${encodeURIComponent(
        username
      )}&role=host`
    );
  };

  return (
    <Button onClick={handleHost} className="w-full">
      Host Game
    </Button>
  );
}
