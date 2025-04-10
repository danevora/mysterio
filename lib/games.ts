/* eslint-disable @typescript-eslint/no-explicit-any */
import { supabase } from "./supabase"
import type { DraftGame, Game } from "@/types/game"
import type { GameContent } from "@/types/game"
import jsPDF from "jspdf"

export async function createGame(gameContent: GameContent): Promise<{ data: Game | null, error: Error | null }> {
  const { data: authUser } = await supabase.auth.getUser()
  
  if (!authUser?.user) {
    return { 
      data: null, 
      error: new Error("You must be logged in to create a game") 
    }
  }

  // Build the DraftGame object from GameContent
  const draft: DraftGame = {
    title: gameContent.title,
    createdBy: authUser.user.id,
    playerCount: gameContent.characters.length,
    gameContent
  }

  const { data, error } = await supabase
    .from('games')
    .insert({
      title: draft.title,
      created_by: draft.createdBy,
      player_count: draft.playerCount,
      game_content: draft.gameContent
    })
    .select()
    .single()

  if (error) {
    return { data: null, error }
  }

  // Transform the database response to match our Game type
  const game: Game = {
    id: data.id,
    title: data.title,
    createdBy: data.created_by,
    playerCount: data.player_count,
    gameContent: data.game_content,
    createdAt: data.created_at
  }

  return { data: game, error: null }
}

export const downloadGame = (gameContent: GameContent) => {
  const pdf = new jsPDF()
  const pageHeight = pdf.internal.pageSize.height
  const maxWidth = 180
  const marginTop = 10
  const lineSpacing = 10
  let currentY = marginTop

  // Helper to add multi-line text with pagination
  const addMultilineText = (
    text: string,
    x: number,
    y: number,
    fontSize = 12
  ) => {
    const lines = pdf.splitTextToSize(text, maxWidth)
    pdf.setFontSize(fontSize)

    lines.forEach((line: any) => {
      if (currentY + lineSpacing > pageHeight - marginTop) {
        pdf.addPage()
        currentY = marginTop
      }
      pdf.text(line, x, currentY)
      currentY += lineSpacing
    })
  }

  // Add Title and Introduction Script
  pdf.setFont("times", "normal")
  pdf.setFontSize(20)
  pdf.text(gameContent.title, 10, currentY)
  currentY += lineSpacing + 5

  pdf.setFontSize(12)
  pdf.text("Host Introduction Script:", 10, currentY)
  currentY += lineSpacing

  addMultilineText(gameContent.hostIntroductionScript, 10, currentY)

  // Add a Page for Each Character
  gameContent.characters.forEach((character: any, index: number) => {
    pdf.addPage()
    currentY = marginTop

    pdf.setFontSize(16)
    pdf.text(`Character ${index + 1}: ${character.name}`, 10, currentY)
    currentY += lineSpacing + 5

    pdf.setFontSize(12)
    pdf.text("Background:", 10, currentY)
    currentY += lineSpacing
    addMultilineText(character.background, 10, currentY)

    pdf.text("Relationships:", 10, currentY)
    currentY += lineSpacing
    addMultilineText(character.relationships.join(", "), 10, currentY)

    pdf.text("Alibi:", 10, currentY)
    currentY += lineSpacing
    addMultilineText(
      `Before Murder: ${character.alibi.beforeMurder}`,
      10,
      currentY
    )
    addMultilineText(
      `During Murder: ${character.alibi.duringMurder}`,
      10,
      currentY
    )
    addMultilineText(
      `After Murder: ${character.alibi.afterMurder}`,
      10,
      currentY
    )

    pdf.text("Corroborates:", 10, currentY)
    currentY += lineSpacing
    addMultilineText(character.corroborates.join(", ") || "None", 10, currentY)

    pdf.text("Traits:", 10, currentY)
    currentY += lineSpacing
    addMultilineText(character.traits.join(", "), 10, currentY)

    pdf.text("Objectives:", 10, currentY)
    currentY += lineSpacing
    addMultilineText(character.objectives.join(", "), 10, currentY)
  })

  // Add Murder Announcement Script
  pdf.addPage()
  currentY = marginTop

  pdf.setFontSize(16)
  pdf.text("Murder Announcement", 10, currentY)
  currentY += lineSpacing + 5

  pdf.setFontSize(12)
  addMultilineText(gameContent.murderAnnouncementScript, 10, currentY)

  // Add Evidence
  pdf.addPage()
  currentY = marginTop

  pdf.setFontSize(16)
  pdf.text("Evidence", 10, currentY)
  currentY += lineSpacing + 5

  pdf.setFontSize(12)
  gameContent.evidenceDescriptions.forEach(
    (evidence: string, index: number) => {
      addMultilineText(`${index + 1}. ${evidence}`, 10, currentY)
    }
  )

  // Add Solution Script
  pdf.addPage()
  currentY = marginTop

  pdf.setFontSize(16)
  pdf.text("Solution", 10, currentY)
  currentY += lineSpacing + 5

  pdf.setFontSize(12)
  addMultilineText(gameContent.solutionScript, 10, currentY)

  // Save the PDF
  pdf.save(`${gameContent.title}.pdf`)
}
