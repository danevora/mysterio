"use client"
import { useState } from "react"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export default function HowToPlayPage() {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <div className="container mx-auto px-4 py-8">
      <Link href="/create-game" className="inline-block mb-6">
        <Button
          variant="outline"
          className={cn(
            "relative overflow-hidden transition-all duration-300 ease-in-out",
            isHovered ? "w-24" : "w-12"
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
            <ArrowLeft className="h-4 w-4" />
          </span>
          <span
            className={cn(
              "absolute inset-0 flex items-center justify-center transition-all duration-300 ease-in-out",
              isHovered
                ? "opacity-100 translate-x-0"
                : "opacity-0 -translate-x-4"
            )}
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </span>
        </Button>
      </Link>

      <h1 className="text-3xl font-bold mb-6">
        How to Play Your Murder Mystery Game
      </h1>

      <p className="mb-6">
        Once you&apos;ve generated your custom murder mystery game, follow these
        instructions to ensure a smooth and engaging gameplay experience. Gather
        your players, print or share the game details, and let the intrigue
        begin!
      </p>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">Preparation</h2>
        <ul className="list-disc pl-6 space-y-2">
          <li>
            <strong>Gather Players:</strong> Make sure you have the exact number
            of players for the game. Each player will take on a specific
            character.
          </li>
          <li>
            <strong>Print or Share the Game PDF:</strong> Download the game PDF
            and either print it or share it digitally with all participants.
          </li>
          <li>
            <strong>Assign Roles:</strong>
            <ul className="list-circle pl-6 mt-2 space-y-1">
              <li>
                Distribute the character pages to each player. Each player
                should only read their own character page to keep their
                information secret.
              </li>
              <li>
                The host (you or another participant) will act as the game
                master to guide the session.
              </li>
            </ul>
          </li>
          <li>
            <strong>Set the Scene:</strong>
            <ul className="list-circle pl-6 mt-2 space-y-1">
              <li>
                Read the Host Introduction Script aloud to the group to set the
                mood and introduce the setting.
              </li>
              <li>
                Decorate the space (optional) to match the game theme for added
                immersion.
              </li>
            </ul>
          </li>
        </ul>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">Gameplay</h2>

        <h3 className="text-xl font-medium mb-2">
          Phase 1: Character Introductions
        </h3>
        <ul className="list-disc pl-6 space-y-2 mb-4">
          <li>
            <strong>Introduce Characters:</strong> Each player takes turns
            introducing their character to the group based on the information
            from their character sheet (background, personality, and
            relationships). Players should not reveal sensitive details like
            their alibi or objectives.
          </li>
          <li>
            <strong>Establish Relationships:</strong> Players can discuss their
            relationships with others openly, setting the tone for future
            interactions.
          </li>
          <li>
            <strong>Get into Character:</strong> Mingle and sleuth while
            embodying your character&apos;s traits, relationships, and
            background
          </li>
        </ul>

        <h3 className="text-xl font-medium mb-2">
          Phase 2: The Murder Announcement
        </h3>
        <ul className="list-disc pl-6 space-y-2 mb-4">
          <li>
            <strong>Announce the Murder:</strong> The host reads the Murder
            Announcement Script aloud, revealing the victim and setting up the
            investigation.
          </li>
          <li>
            <strong>Reveal Evidence:</strong> The host reads the list of
            evidence and makes it available for players to reference throughout
            the investigation.
          </li>
        </ul>

        <h3 className="text-xl font-medium mb-2">Phase 3: Investigation</h3>
        <ul className="list-disc pl-6 space-y-2 mb-4">
          <li>
            <strong>Interact and Question:</strong>
            <ul className="list-circle pl-6 mt-2 space-y-1">
              <li>
                Players should engage in conversations, ask each other
                questions, and try to uncover inconsistencies in others&apos;
                alibis or motives.
              </li>
              <li>
                Players can share information or choose to withhold details
                based on their character&apos;s objectives.
              </li>
            </ul>
          </li>
          <li>
            <strong>Collaborate or Deceive:</strong> Use your character&apos;s
            relationships, traits, and objectives to guide your interactions.
            Bluffing, alliances, and misdirection are all allowed!
          </li>
        </ul>

        <h3 className="text-xl font-medium mb-2">Phase 4: Final Accusations</h3>
        <ul className="list-disc pl-6 space-y-2 mb-4">
          <li>
            <strong>Present Theories:</strong> After a set amount of time (e.g.,
            20-30 minutes), players take turns presenting their theories about
            the murderer, their motive, and how they committed the crime.
          </li>
          <li>
            <strong>Vote on the Murderer:</strong> Players collectively vote on
            who they think the murderer is. The person with the most votes is
            &quot;accused.&quot;
          </li>
        </ul>

        <h3 className="text-xl font-medium mb-2">Phase 5: The Reveal</h3>
        <ul className="list-disc pl-6 space-y-2 mb-4">
          <li>
            <strong>Host Reads the Solution:</strong> The host reads the
            Solution Script aloud to reveal the truth about the murder.
          </li>
          <li>
            Players find out if they successfully uncovered the mystery or if
            the murderer escaped justice.
          </li>
        </ul>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">Tips for a Fun Game</h2>
        <ul className="list-disc pl-6 space-y-2">
          <li>
            <strong>Stay in Character:</strong> Embrace your character&apos;s
            traits and objectives to make the game more immersive and enjoyable.
          </li>
          <li>
            <strong>Encourage Role-Playing:</strong> Use accents, gestures, or
            other theatrical elements to bring your character to life.
          </li>
          <li>
            <strong>Keep the Atmosphere Light:</strong> Remember, the goal is to
            have fun, even if things get competitive or heated.
          </li>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Optional Enhancements</h2>
        <ul className="list-disc pl-6 space-y-2">
          <li>
            <strong>Add Costumes:</strong> Encourage players to dress up based
            on their characters.
          </li>
          <li>
            <strong>Create Props:</strong> Print out the evidence or use small
            props (e.g., a fake dagger, vial, or map) to make the experience
            more interactive.
          </li>
          <li>
            <strong>Set the Mood with Music:</strong> Play background music or
            sound effects that fit the theme.
          </li>
        </ul>
      </section>
    </div>
  )
}
