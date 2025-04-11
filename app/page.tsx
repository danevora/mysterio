"use client";

import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Users } from "lucide-react";

const sampleCovers = [
  {
    title: "The Manor Mystery",
    image: "/samples/manor.png",
    route: "/sample-games/manor",
    description: "A classic whodunit in an English countryside estate",
    playerCount: 5,
  },
  {
    title: "Cruise Ship Conspiracy",
    image: "/samples/cruise.png",
    route: "/sample-games/cruise",
    description: "Murder on the high seas",
    playerCount: 11,
  },
];

export default function Home() {
  const router = useRouter();
  return (
    <div className="px-4 py-8">
      {/* Hero Section */}
      <div className="text-center mb-16">
        <h1 className="text-6xl font-bold mb-4 text-primary">Mysterio</h1>
        <p className="text-2xl mb-8 text-muted-foreground">
          Create your perfect murder mystery party game in seconds
        </p>
        <Link
          href="/create-game"
          className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-4 rounded-lg text-xl transition-colors"
        >
          Create Your Mystery
        </Link>
      </div>

      {/* Description Section */}
      <div className="max-w-3xl mx-auto mb-16 text-center">
        <h2 className="text-3xl font-semibold mb-4 text-foreground">
          What is Mysterio?
        </h2>
        <p className="text-lg text-muted-foreground mb-4">
          Mysterio is your AI-powered murder mystery game generator. In just
          seconds, create a fully customized party game complete with character
          backgrounds, clues, and a thrilling storyline that will keep your
          guests guessing until the dramatic reveal.
        </p>
        <p className="text-lg text-muted-foreground">
          Perfect for dinner parties, team building events, or any special
          occasion where you want to add a dash of mystery and excitement.
        </p>
      </div>

      {/* Sample Games Grid */}
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-semibold mb-8 text-center text-foreground">
          Sample Mysteries
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {sampleCovers.map((cover) => (
            <div
              key={cover.title}
              className="rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow border cursor-pointer"
              onClick={() => router.push(cover.route)}
            >
              <div className="relative aspect-[4/3]">
                <Image
                  src={cover.image}
                  alt={cover.title}
                  layout="fill"
                  objectFit="cover"
                  className="rounded-t-lg"
                />
              </div>
              <div className="p-4">
                <div className="flex justify-between items-center mb-2">
                  <h3 className="text-xl font-semibold">{cover.title}</h3>
                  <div className="flex items-center gap-1 text-muted-foreground">
                    <Users className="h-4 w-4" />
                    <span>{cover.playerCount}</span>
                  </div>
                </div>
                <p className="text-muted-foreground">{cover.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
