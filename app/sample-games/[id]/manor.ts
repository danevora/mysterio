import { GameContent } from "@/types/game";

export const manorGame: GameContent = {
  title: "The Manor Mystery",
  characters: [
    {
      name: "Lady Evelyn (The Widow)",
      alibi: {
        afterMurder: "At 10 PM, she joined the group for the evening's planned musical performance.",
        beforeMurder: "At 7 PM, Lady Evelyn was seen conversing animatedly with the butler.",
        duringMurder: "At 9 PM, she was reportedly reading in the drawing-room, keeping mostly to herself."
      },
      traits: [
        "Refined",
        "Resilient",
        "Secretive"
      ],
      background: "Lady Evelyn married into the Hawthorne family several years ago and was a beloved wife to the late Sir Edward Hawthorne, Reginald's older brother. Her life has been marked by both privilege and pain, as she transitioned from a commoner background into aristocratic life. Her marriage was not devoid of strife, with whispers of her hiding a fiery temper beneath her poise. Since Sir Edward's death, she has become even more enigmatic, maintaining high-standing within the estate. Evelyn's relationship with Isabella is distant at best but supportive from afar, respecting her late husband's wishes. Recently, she's become closer to Dr. Victor Lancaster, who helped during her late husband's illness.",
      objectives: [
        "Uncover hidden agendas of the guests",
        "Maintain her dignified image"
      ],
      corroborates: [
        "Dr. Victor Lancaster's story"
      ],
      relationships: [
        "Mother of Isabella Hawthorne",
        "Close friend of Dr. Victor Lancaster",
        "Admires Lord Reginald from afar"
      ]
    },
    {
      name: "Dr. Victor Lancaster (The Physician)",
      alibi: {
        afterMurder: "At 10:30 PM, he responded to a commotion from the servants.",
        beforeMurder: "At 7 PM, Dr. Lancaster was seen taking a solitary walk around the manor gardens.",
        duringMurder: "Around 9 PM, he claims to have been writing notes in his study."
      },
      traits: [
        "Observant",
        "Cautious",
        "Analytical"
      ],
      background: "Dr. Victor Lancaster, a long-serving physician to the Hawthorne family, is known for his meticulous nature and calm demeanor—a reassuring presence. His relationship with the Hawthornes began decades ago, during the late Sir Edward's declining health. Rumors of a scandal involving Lady Evelyn piqued his interest, but propriety kept him silent. Now serving as a confidant to Lady Evelyn, his position grants him access to much of the manor's inner workings and secrets. His keen interest in Isabella's newfound international ties has sparked curiosity among guests, leading some to question his motives.",
      objectives: [
        "Investigate Isabella's international connections",
        "Ensure Lady Evelyn's wellbeing"
      ],
      corroborates: [
        "Lady Evelyn's time alone"
      ],
      relationships: [
        "Close ally of Lady Evelyn",
        "Family doctor to the Hawthornes",
        "Suspicious of Isabella's new acquaintances"
      ]
    },
    {
      name: "Isabella Hawthorne (The Heiress)",
      alibi: {
        afterMurder: "By 10:15 PM, Isabella was entertaining guests with a piano recital in the ballroom.",
        beforeMurder: "At 7 PM, Isabella was preparing for the night's performances with the pianist.",
        duringMurder: "At 9 PM, she was seen leaving the library holding a large tome."
      },
      traits: [
        "Charming",
        "Ambitious",
        "Independent"
      ],
      background: "Isabella, the young and affluent heiress, grew up in the lavish arms of Ashwood Manor. Her father's untimely death empowered her to take an active role in managing the estate's affairs, fostering a strong bond with her cousin, Reginald. Her recent engagement to Miles Carter, an enigmatic American businessman, raised more than a few eyebrows amongst the elite. A spirited woman, Isabella enjoys hosting artists and philosophers, whom she feels bring life and intrigue to the otherwise conservative household. Though poised, her wit is sharp, often catching others off-guard.",
      objectives: [
        "Protect her engagement against criticism",
        "Discover who she can trust at the manor"
      ],
      corroborates: [
        "The pianist's whereabouts"
      ],
      relationships: [
        "Daughter of the late Sir Edward and Lady Evelyn",
        "Cousin to Lord Reginald Hawthorne",
        "Recently engaged to an American businessman, Miles Carter"
      ]
    },
    {
      name: "Lord Reginald Hawthorne (The Master of the Manor)",
      alibi: {
        afterMurder: "Around 10:20 PM, Reginald stepped out for a breath of fresh air on the balcony.",
        beforeMurder: "At 7 PM, he was hosting a gathering in the main hall, addressing the guests.",
        duringMurder: "At 9 PM, he remained in conversation with international dignitaries."
      },
      traits: [
        "Charismatic",
        "Strategic",
        "Authoritative"
      ],
      background: "Lord Reginald inherited Ashwood Manor after his late father's demise, skillfully managing the estate's sprawling responsibilities. Balancing modernization with family traditions, he prides himself on being a progressive lord amidst an evolving society. His relationship with Isabella is pivotal, serving as a mentor and guide through societal challenges. Though efficient and gracious, Reginald harbors grand ambitions, perhaps even aspirations beyond the English borders—something his noble blood and upbringing permit with relative ease. He distances himself from Lady Evelyn's rumors, maintaining a formal but distanced rapport.",
      objectives: [
        "Uphold the family reputation",
        "Strengthen international alliances"
      ],
      corroborates: [
        "Isabella's recital timing"
      ],
      relationships: [
        "Cousin to Isabella Hawthorne",
        "Maintains a polite distance from Lady Evelyn",
        "Employs Dr. Victor Lancaster for estate matters"
      ]
    },
    {
      name: "Miles Carter (The Businessman)",
      alibi: {
        afterMurder: "At 10 PM, joined the crowd for the evening's opening number.",
        beforeMurder: "At 7 PM, caught admiring artwork in the gallery with a guest.",
        duringMurder: "By 9 PM, seen in deep discussion with another businessman at the manor."
      },
      traits: [
        "Entrepreneurial",
        "Suave",
        "Determined"
      ],
      background: "Miles Carter, a self-made businessman with a trading empire that spans across the Atlantic, found himself entranced by the world of high society upon meeting Isabella. His ventures in textiles have afforded him respect in business circles but suspicion within the aristrocratic enclave. Dr. Victor Lancaster sees him as an unwelcome foreign element in Isabella's life, whereas Miles only seeks to impress the Hawthorns, hoping to blend his modern insights with their age-old traditions. Despite his wealth, few understand whether Miles' interests lie solely in love or perhaps the far-reaching influence of the Hawthorne lineage.",
      objectives: [
        "Win over the Hawthorne family",
        "Expand his social influence and network"
      ],
      corroborates: [
        "Lord Reginald's outdoor excursion"
      ],
      relationships: [
        "Fiancé to Isabella Hawthorne",
        "Viewed skeptically by Dr. Victor Lancaster",
        "Seeks Lord Reginald's approval"
      ]
    }
  ],
  solutionScript: "The truth reveals itself with each piece of the puzzle laid bare. The broken clasp found near Reginald was no coincidental ornament. A heated argument between the loving cousins, stemming from a contract Reginald intended to retract, spiraled beyond control. Isabella, conflicted between familial duty and a budding empire with Miles, acted impulsively. The reading glasses facilitated her plan—an illicit exploration in Reginald's study, where she mistakenly left them. The soil bespoke a clandestine meeting in the garden, where she had time to plot. Evidence had whispered her name consistently, yet Miles's potential as a scapegoat muddied the waters well. But it was Isabella's fingerprints on Reginald's shirt, unseen to us until the final reveal, that secured her fate. In protecting both family's legacy and her own trajectory, she saw no other path but one of tragic consequence. Justice speaks now, and the manor's secrets sigh once more in relief.",
  evidenceDescriptions: [
    "A pair of reading glasses found near Reginald's body, with fingerprints unaccounted for.",
    "A crumpled business contract in Reginald's pocket, referring to a deal with Miles Carter.",
    "A broken necklace clasp on the floor, known to belong to Isabella, mere inches from Reginald's hand.",
    "Slight traces of soil on Reginald's shoes, unusual for someone confined to the indoors recently.",
    "A wine stain on the library carpet, seemingly fresh and without suitable explanation."
  ],
  hostIntroductionScript: "Welcome, one and all, to the esteemed Ashwood Manor, nestled in the picturesque heart of the English countryside. You stand amidst grandeur and history, where tales of old still whisper through the corridors and the gentle breeze meanders over the rolling hills. Today, we gather to commemorate a splendid occasion. The esteemed and illustrious family, the Hawthornes, who've owned the manor for generations, kindly open their doors to us for a grand celebration. This gathering serves to honor Lord Reginald Hawthorne's newfound alliance with an ancient line overseas, a joining of traditions both formidable and gently steeped in heritage. Please, enjoy the sumptuous delicacies on offer and let your conversations be as vibrant as the gardens that surround us. While you revel in the beauty and history of Ashwood Manor, do take a moment to marvel at the stunning art collection amassed by the family over the years and exchange your findings with one another. Remember, the night's festivities promise an exciting interlude to what we hope will be an unforgettable evening. But all's not just merriment, for some say that the manor holds secrets awaiting discovery. So, doubt not the tales you might uncover within these walls. We invite you to indulge in the mystery that is Ashwood Manor. So without further ado, let us immerse ourselves in the night's wonders and pleasantries, and raise a toast to Lord Reginald and the fabulous night that lies ahead.",
  murderAnnouncementScript: "Attention, Lords and Ladies, it is with great distress that I must make an urgent announcement. Not more than an hour ago, a grave occurrence has befallen us. The night, meant for merriment, now shrouds us in solemnity. Lord Reginald Hawthorne has been discovered lifeless in the library, amidst the hushed whispers of this grand old manor. He was last seen engrossed in matters of international importance, his mind a bastion of ambitions and plans. Yet as the clock struck ten, the drawbridge between life and eternity fell. His body now lay near ancestral tomes, the air thickening with questions rather than the echo of celebration. We must gather clues, my guests, for the truth lies within the labyrinth of tonight's events. A legacy extinguished, a future uncertain—tonight, we become both witnesses and detectives."
};