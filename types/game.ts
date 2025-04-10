export interface DraftGame {
    title: string
    createdBy: string
    playerCount: number
    gameContent: GameContent
}

export interface Game extends DraftGame {
    id: string
    createdAt: string
}

export interface Alibi {
  beforeMurder: string
  duringMurder: string
  afterMurder: string
}

export interface Character {
  name: string
  background: string
  relationships: string[]
  alibi: Alibi
  corroborates: string[]
  traits: string[]
  objectives: string[]
}

export interface GameContent {
  title: string
  hostIntroductionScript: string
  characters: Character[]
  murderAnnouncementScript: string
  evidenceDescriptions: string[]
  solutionScript: string
}