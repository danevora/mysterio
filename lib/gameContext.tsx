"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { createContext, useContext, useEffect, useState } from "react";
import { Socket } from "socket.io-client";
import { connectSocket, disconnectSocket } from "./socketClient";

export enum GamePhase {
  LOBBY = "lobby",
  INTRODUCTION = "introduction",
  CHARACTER_INTRODUCTIONS = "character_introductions",
  SOCIALIZATION = "socialization",
  MURDER_ANNOUNCEMENT = "murder_announcement",
  GROUP_DISCUSSION = "group_discussion",
  EVIDENCE_REVEAL = "evidence_reveal",
  FINAL_ACCUSATIONS = "final_accusations",
  MURDERER_REVEAL = "murderer_reveal",
}

interface Player {
  name: string;
  isHost: boolean;
  character?: {
    name: string;
    background: string;
    relationships: string[];
    alibi: {
      beforeMurder: string;
      duringMurder: string;
      afterMurder: string;
    };
  };
  isReady: boolean;
}

interface GameState {
  gameId: string;
  hostId: string;
  phase: GamePhase;
  players: {
    [socketId: string]: Player;
  };
}

interface GameContextType {
  gameState: GameState | null;
  socket: Socket | null;
  isHost: boolean;
  playerName: string;
  setReady: () => void;
  nextPhase: () => void;
  assignCharacter: (targetPlayerId: string, character: any) => void;
}

const GameContext = createContext<GameContextType | null>(null);

export const useGame = () => {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error("useGame must be used within a GameProvider");
  }
  return context;
};

export const GameProvider = ({
  children,
  gameId,
  playerName,
  isHost,
}: {
  children: React.ReactNode;
  gameId: string;
  playerName: string;
  isHost: boolean;
}) => {
  const [socket, setSocket] = useState<Socket | null>(null);
  const [gameState, setGameState] = useState<GameState | null>(null);

  useEffect(() => {
    const socket = connectSocket();
    setSocket(socket);

    if (isHost) {
      socket.emit("host_game", { gameId, hostId: socket.id, playerName });
    } else {
      socket.emit("join_game", { gameId, playerName });
    }

    socket.on("game_state_update", (newState: GameState) => {
      setGameState(newState);
    });

    socket.on("game_ended", ({ reason }) => {
      alert(`Game ended: ${reason}`);
      // Handle game end (e.g., redirect to home)
    });

    return () => {
      disconnectSocket();
    };
  }, [gameId, playerName, isHost]);

  const setReady = () => {
    socket?.emit("toggle_ready", { gameId });
  };

  const nextPhase = () => {
    if (isHost) {
      socket?.emit("force_next_phase", { gameId });
    }
  };

  const assignCharacter = (targetPlayerId: string, character: any) => {
    if (isHost) {
      socket?.emit("assign_character", { gameId, targetPlayerId, character });
    }
  };

  return (
    <GameContext.Provider
      value={{
        gameState,
        socket,
        isHost,
        playerName,
        setReady,
        nextPhase,
        assignCharacter,
      }}
    >
      {children}
    </GameContext.Provider>
  );
};
