'use client';

import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';
import { generateRoomCode } from '@/lib/utils';

interface HostGameButtonProps {
  gameId: string;
}

export function HostGameButton({ gameId }: HostGameButtonProps) {
  const router = useRouter();

  const handleHost = () => {
    const roomCode = generateRoomCode();
    router.push(`/play/${roomCode}?gameId=${gameId}&role=host`);
  };

  return (
    <Button onClick={handleHost} className="w-full">
      Host Game
    </Button>
  );
}
