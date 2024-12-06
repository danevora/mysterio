import OpenAI from "openai"
import { zodResponseFormat } from "openai/helpers/zod"
import { z } from "zod"
import { NextResponse } from "next/server"

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY })

// Define the Zod schema for the murder mystery game
const GameSchema = z.object({
  title: z.string().describe("The title of the murder mystery game."),
  hostIntroductionScript: z
    .string()
    .describe(
      "An introduction script that sets the stage for the game, narrated by the host to welcome players and provide context for the mystery. Should take the host about 2 minutes to read."
    ),
  characters: z
    .array(
      z.object({
        name: z
          .string()
          .describe(
            "The name and role of the character, e.g., 'Cualli (The Apprentice)'. Should include a descriptive title or role for added context."
          ),
        relationships: z
          .array(z.string())
          .describe(
            "A list of relationships or connections this character has with other characters, providing interpersonal dynamics and potential motives."
          ),
        background: z
          .string()
          .describe(
            "The personal history and key details about the character's role and personality, including their connection to the victim."
          ),
        alibi: z
          .object({
            beforeMurder: z
              .string()
              .describe(
                "What the character claims to have been doing before the murder."
              ),
            duringMurder: z
              .string()
              .describe(
                "What the character claims to have been doing during the murder."
              ),
            afterMurder: z
              .string()
              .describe(
                "What the character claims to have been doing after the murder."
              ),
          })
          .describe(
            "A detailed breakdown of the character's whereabouts and activities before, during, and after the murder, to aid in solving the mystery."
          ),
        corroborates: z
          .array(z.string())
          .describe(
            "A list of other characters this character's alibi supports or validates, adding complexity to the investigation."
          ),
        traits: z
          .array(z.string())
          .describe(
            "A list of character traits or personality attributes (e.g., 'Clever', 'Ambitious', 'Manipulative'). These traits should influence the character's behavior and objectives."
          ),
        objectives: z
          .array(z.string())
          .describe(
            "Specific goals or motivations for the character to achieve during the game (e.g., 'Uncover others’ motives', 'Deflect suspicion away from themselves')."
          ),
      })
    )
    .describe(
      "A list of all characters in the game, each with detailed profiles including relationships, background, alibis, corroborations, traits, and objectives."
    ),
  murderAnnouncementScript: z
    .string()
    .describe(
      "The script that announces the murder, describing the event in a dramatic and engaging way to set the tone for the investigation."
    ),
  evidenceDescriptions: z
    .array(z.string())
    .describe(
      "A list of evidence found at the crime scene or elsewhere. Each piece of evidence should hint at a character's involvement or serve as a clue in solving the mystery."
    ),
  solutionScript: z
    .string()
    .describe(
      "A detailed explanation of how the murder unfolded, tying together evidence, alibis, and motives to reveal the murderer and their actions."
    ),
})

// POST route to create game content
export async function POST(req: Request) {
  try {
    const { theme, playerCount } = await req.json()

    const completion = await openai.beta.chat.completions.parse({
      model: "gpt-4o-2024-08-06",
      messages: [
        {
          role: "system",
          content:
            "You are an assistant that generates murder mystery games in JSON format.",
        },
        {
          role: "user",
          content: `Create a murder mystery game with the theme "${theme}" and ${playerCount} characters.`,
        },
      ],
      response_format: zodResponseFormat(GameSchema, "game"),
    })

    // Extract the parsed response
    const game = completion.choices[0].message.parsed

    // Return the parsed game content as JSON
    return NextResponse.json(game)
  } catch (error) {
    console.error("Error generating the game:", error)
    return NextResponse.json(
      { error: "Failed to generate the game" },
      { status: 500 }
    )
  }
}
