/* eslint-disable @typescript-eslint/no-explicit-any */
import jsPDF from "jspdf"

const downloadGame = (gameContent: any) => {
  const pdf = new jsPDF()

  // Add Title and Introduction Script
  pdf.setFontSize(20)
  pdf.text(gameContent.title, 10, 20)
  pdf.setFontSize(12)
  pdf.text("Host Introduction Script:", 10, 30)
  pdf.setFontSize(10)
  pdf.text(gameContent.hostIntroductionScript, 10, 40, { maxWidth: 180 })

  // Add a Page for Each Character
  gameContent.characters.forEach((character: any, index: number) => {
    pdf.addPage()
    pdf.setFontSize(16)
    pdf.text(`Character ${index + 1}: ${character.name}`, 10, 20)
    pdf.setFontSize(12)
    pdf.text("Background:", 10, 30)
    pdf.text(character.background, 10, 40, { maxWidth: 180 })

    pdf.text("Relationships:", 10, 60)
    pdf.text(character.relationships.join(", "), 10, 70, { maxWidth: 180 })

    pdf.text("Alibi:", 10, 90)
    pdf.text(`Before Murder: ${character.alibi.beforeMurder}`, 10, 100, {
      maxWidth: 180,
    })
    pdf.text(`During Murder: ${character.alibi.duringMurder}`, 10, 110, {
      maxWidth: 180,
    })
    pdf.text(`After Murder: ${character.alibi.afterMurder}`, 10, 120, {
      maxWidth: 180,
    })

    pdf.text("Corroborates:", 10, 140)
    pdf.text(character.corroborates.join(", "), 10, 150, { maxWidth: 180 })

    pdf.text("Traits:", 10, 170)
    pdf.text(character.traits.join(", "), 10, 180, { maxWidth: 180 })

    pdf.text("Objectives:", 10, 200)
    pdf.text(character.objectives.join(", "), 10, 210, { maxWidth: 180 })
  })

  // Add Murder Announcement Script
  pdf.addPage()
  pdf.setFontSize(16)
  pdf.text("Murder Announcement", 10, 20)
  pdf.setFontSize(12)
  pdf.text(gameContent.murderAnnouncementScript, 10, 30, { maxWidth: 180 })

  // Add Evidence
  pdf.addPage()
  pdf.setFontSize(16)
  pdf.text("Evidence", 10, 20)
  pdf.setFontSize(12)
  gameContent.evidenceDescriptions.forEach(
    (evidence: string, index: number) => {
      pdf.text(`${index + 1}. ${evidence}`, 10, 30 + index * 10, {
        maxWidth: 180,
      })
    }
  )

  // Add Solution Script
  pdf.addPage()
  pdf.setFontSize(16)
  pdf.text("Solution", 10, 20)
  pdf.setFontSize(12)
  pdf.text(gameContent.solutionScript, 10, 30, { maxWidth: 180 })

  // Save the PDF
  pdf.save(`${gameContent.title}.pdf`)
}

export default downloadGame
