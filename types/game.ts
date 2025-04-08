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
