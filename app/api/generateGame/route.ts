import OpenAI from "openai"
import { zodResponseFormat } from "openai/helpers/zod"
import { z } from "zod"

// Define the Zod schema for the murder mystery game
const GameSchema = z.object({
  title: z.string().describe("The title of the murder mystery game."),
  hostIntroductionScript: z
    .string()
    .describe("An introduction script narrated by the host to set the stage."),
  characters: z
    .array(
      z.object({
        name: z.string().describe("Character name and descriptive title."),
        relationships: z
          .array(z.string())
          .describe("Relationships with others."),
        background: z.string().describe("Character's personal history."),
        alibi: z.object({
          beforeMurder: z.string().describe("What the character did before."),
          duringMurder: z.string().describe("What the character did during."),
          afterMurder: z.string().describe("What the character did after."),
        }),
        corroborates: z
          .array(z.string())
          .describe("Other characters they support."),
        traits: z.array(z.string()).describe("Personality traits."),
        objectives: z
          .array(z.string())
          .describe("Character objectives or goals."),
      })
    )
    .describe("List of all characters in the game."),
  murderAnnouncementScript: z
    .string()
    .describe("Script announcing the murder."),
  evidenceDescriptions: z
    .array(z.string())
    .describe("Descriptions of evidence found in the mystery."),
  solutionScript: z.string().describe("Explanation of the solution."),
})

// Configure OpenAI
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY })

// Mark this API route as an Edge Function
export const config = {
  runtime: "edge",
}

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
    return new Response(JSON.stringify(game), {
      headers: { "Content-Type": "application/json" },
    })
  } catch (error) {
    console.error("Error generating the game:", error)

    return new Response(
      JSON.stringify({ error: "Failed to generate the game" }),
      {
        status: 500,
        headers: { "Content-Type": "application/json" },
      }
    )
  }
}
