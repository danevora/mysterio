import { GameContent } from "@/types/game";

export const cruiseGame: GameContent = {
    title: "Cruise Ship Conspiracy",
    hostIntroductionScript: "Welcome aboard the luxurious cruise liner, the Majestic Voyager! Today, you set sail on a remarkable voyage across serene, turquoise waters. Joining us on this family-friendly adventure are the intertwined Appleton and Barkley families, renowned for their tight-knit bonds and shared histories. As the sun dips beneath the horizon, we’ll cruise towards new adventures filled with laughter, relaxation, and exploration. While the children frolic in the ship's sprawling play areas, the parents unwind and enjoy the enchanting evenings under the starlit sky. It’s the perfect holiday to renew friendships, create memories, and revel in the beauty of the open sea. We invite you to get comfortable, explore the grand amenities onboard, and prepare for a journey that promises to be unforgettable. So grab your deck chairs, and may the ocean breeze guide us to countless delightful discoveries!",
    characters: [
        {
            name: "Charles Appleton (The Patriarch)",
            relationships: [
                "Married to Veronica Appleton",
                "Father of Lily and Michael",
                "Brother-in-law to Andrew Barkley"
            ],
            background: "Charles Appleton is the stern yet affectionate head of the Appleton family who insists on maintaining the family's good name. A self-made entrepreneur, he often boasts of his business acumen. Known for being a bit overbearing, he sometimes ruffles feathers within the family, especially when offering unsolicited advice. He recently had a significant falling out with his brother-in-law, Andrew, over an undisclosed business opportunity, a topic Charles seems eager to revisit on this cruise.",
            alibi: {
                "beforeMurder": "Before the murder at around 7 PM, Charles was seen in the ship's casino trying his luck.",
                "duringMurder": "During the murder at 8 PM, he claims he was on a business call in his cabin.",
                "afterMurder": "After the murder at 9 PM, Charles was at the ship's bar, greeting family and other guests."
            },
            corroborates: [],
            traits: [
                "Stern",
                "Proud",
                "Judgmental"
            ],
            objectives: [
                "Ensure the Appleton family sticks together",
                "Resolve disputes with Andrew Barkley"
            ]
        },
        {
            name: "Veronica Appleton (The Socialite)",
            relationships: [
                "Married to Charles Appleton",
                "Mother of Lily and Michael",
                "Sister of Andrew Barkley"
            ],
            background: "The charming and tactful Veronica is known for her impeccable social skills and ability to mend rifts within the family. A devoted mother, she seeks harmony amongst the children and adults alike. Veronica hosted this cruise to celebrate her recent birthday and is keen on smoothing over her husband’s recent quarrels with her brother, Andrew. She possesses an uncanny ability to gather and piece together little bits of information unnoticed by others.",
            alibi: {
                "beforeMurder": "Around 7 PM, Veronica was seen mingling at her own hosted gathering in the dining room.",
                "duringMurder": "During the murder at 8 PM, she was admiring the artwork at the gallery onboard.",
                "afterMurder": "After the murder at 9 PM, she returned to her suite to freshen up."
            },
            corroborates: [
                "Lily Appleton's alibi in the gallery during the murder"
            ],
            traits: [
                "Charming",
                "Diplomatic",
                "Perceptive"
            ],
            objectives: [
                "Reconcile Charles and Andrew",
                "Find out secrets her brother might be hiding"
            ]
        },
        {
            name: "Lily Appleton (The Adventurer)",
            relationships: [
                "Daughter of Charles and Veronica Appleton",
                "Cousin to Rachel and Jacob Barkley"
            ],
            background: "Lily is a fiercely independent young woman, always seeking the next thrill. With a penchant for sailing and exploring, she dreams of owning her own yacht one day. Recently returned from a solo backpacking trip, Lily finds herself pondering her future and her place in the family dynamics. She finds intense family situations exhausting and often escapes to adventure-filled activities to blow off steam.",
            alibi: {
                "beforeMurder": "Before the murder at 6:30 PM, Lily was sipping cocktails with some passengers in the top deck lounge.",
                "duringMurder": "During the murder at 8 PM, Lily was exploring the ship's art gallery.",
                "afterMurder": "After the murder at 9:30 PM, Lily joined the karaoke party in the lounge."
            },
            corroborates: [
                "Veronica Appleton's presence in the art gallery"
            ],
            traits: [
                "Independent",
                "Energetic",
                "Curious"
            ],
            objectives: [
                "Explore freedom and future ambitions",
                "Understand family tensions from a distance"
            ]
        },
        {
            name: "Michael Appleton (The Troublemaker)",
            relationships: [
                "Son of Charles and Veronica Appleton",
                "Cousin to Rachel and Jacob Barkley"
            ],
            background: "Michael, the youngest Appleton, is known for his mischievous antics that often land him in hot water. With a talent for stirring up trouble and an inability to keep secrets, he’s always on the lookout for new pranks or schemes. Although often regarded as the black sheep of the family, Michael's intelligence often surprises others, and he harbors a surprising ability to observe details others might miss.",
            alibi: {
                "beforeMurder": "At 7 PM, Michael was setting up a prank in the children's play area.",
                "duringMurder": "During the murder at 8 PM, Michael claims he was playing hide and seek with the younger cousins.",
                "afterMurder": "After the murder at 9 PM, he joined his parents at the bar, glowing with tales of harmless fun."
            },
            corroborates: [],
            traits: [
                "Rebellious",
                "Observant",
                "Clever"
            ],
            objectives: [
                "Derail any serious conflict within the family",
                "Uncover any secrets about infidelity among the adults"
            ]
        },
        {
            name: "Andrew Barkley (The Entrepreneur)",
            relationships: [
                "Married to Sylvia Barkley",
                "Father of Rachel and Jacob",
                "Brother-in-law to Veronica Appleton"
            ],
            background: "Andrew is the quintessential businessman always seeking the next big opportunity. Having a competitive streak, he constantly bickers with his brother-in-law Charles about who has the best ideas. Behind his charming facade lies a cunning individual who never misses a chance to capitalize on others’ mistakes. An argument over a recent venture has caused tension with Charles, overshadowing happy family moments.",
            alibi: {
                "beforeMurder": "At 7 PM, Andrew was reviewing his emails in his cabin.",
                "duringMurder": "During the murder at 8 PM, he claims to be discussing future investments over the phone in one of the ship's quiet lounges.",
                "afterMurder": "After the murder at 9:10 PM, Andrew was attending a business networking event in the conference room."
            },
            corroborates: [],
            traits: [
                "Cunning",
                "Competitive",
                "Charming"
            ],
            objectives: [
                "Resolve business disputes with Charles",
                "Gauge interest in a new investment from family"
            ]
        },
        {
            name: "Sylvia Barkley (The Organizer)",
            relationships: [
                "Married to Andrew Barkley",
                "Mother of Rachel and Jacob",
                "Sister-in-law to Veronica Appleton"
            ],
            background: "A master planner, Sylvia uses her organizational skills to ensure family events run smoothly. She’s always planning the next outing, be it a family vacation or a chic dinner party. Despite her friendly disposition, Sylvia occasionally feels undermined by the larger-than-life personalities in the family, particularly Veronica. She strives to prove her worth through perfect execution and has definite ideas for improving family dynamics.",
            alibi: {
                "beforeMurder": "At 7 PM, Sylvia was overseeing the menu arrangements in the dining hall.",
                "duringMurder": "During the murder at 8 PM, she claims she was discussing event plans with the ship crew in her suite.",
                "afterMurder": "After the murder at 9 PM, she was seen at the welcome cocktail event on the deck."
            },
            corroborates: [],
            traits: [
                "Organized",
                "Unassuming",
                "Eager to please"
            ],
            objectives: [
                "Host a flawless family dinner",
                "Improve her reputation within the family"
            ]
        },
        {
            name: "Rachel Barkley (The Scholar)",
            relationships: [
                "Daughter of Andrew and Sylvia Barkley",
                "Cousin to Lily and Michael Appleton"
            ],
            background: "A dedicated scholar, Rachel has always excelled academically, a fact she wears with a blend of pride and insecurity in her chaotic family. Known for her methodical approach to problems, she spends her leisure with books, dismissing teenage frivolities. Recently she's been focusing on ethical business practices, a point of contention with her father, Andrew, whose cutthroat business tactics she disdains.",
            alibi: {
                "beforeMurder": "At 7 PM, Rachel was engrossed in a book on ethical investments in the lounge.",
                "duringMurder": "During the murder at 8 PM, she was continuing her research alone in the library.",
                "afterMurder": "After the murder at 9 PM, she reluctantly joined family for dinner in the dining hall."
            },
            corroborates: [],
            traits: [
                "Intelligent",
                "Principled",
                "Independent"
            ],
            objectives: [
                "Advocate ethical practices to her father",
                "Keep tabs on family controversies"
            ]
        },
        {
            name: "Jacob Barkley (The Dreamer)",
            relationships: [
                "Son of Andrew and Sylvia Barkley",
                "Cousin to Lily and Michael Appleton"
            ],
            background: "Jacob is the quintessential dreamer, always lost in a world of creativity and invention. He finds solace in sketching and dreaming about inventions. Unlike his father, Jacob resents the business world and longs to pursue a creative career. Despite his quiet demeanor, he tends to make provocative statements that challenge family members' traditional views, particularly about material success.",
            alibi: {
                "beforeMurder": "At 6:45 PM, Jacob was sketching by the pool.",
                "duringMurder": "During the murder at 8 PM, Jacob claims he was in his room composing music.",
                "afterMurder": "After the murder at 9:30 PM, he was seen gazing at the stars on the observation deck."
            },
            corroborates: [],
            traits: [
                "Creative",
                "Introverted",
                "Idealistic"
            ],
            objectives: [
                "Push back against his father's business ideals",
                "Express creativity freely on the cruise"
            ]
        },
        {
            name: "Victoria Collins (The Doctor)",
            relationships: [
                "Guest family friend with ties to both families",
                "Mentor to Rachel Barkley"
            ],
            background: "Victoria, a brilliant physician, chose this cruise for a well-deserved holiday. Her professional life is often a whirlwind, and this trip is an opportunity to unwind. An old college friend of Veronica's, she often lends an ear to the family grievances. Her no-nonsense approach to life allows her to see through facades. Victoria's keen insight into human nature and her history with the families make her dependable yet hard to fool.",
            alibi: {
                "beforeMurder": "At 6:50 PM, Victoria was having tea with Veronica in the upper deck café.",
                "duringMurder": "During the murder at 8 PM, she was reviewing medical journals in her cabin.",
                "afterMurder": "After the murder at 9 PM, she was attending to someone on the dining deck with a minor health issue."
            },
            corroborates: [
                "Veronica Appleton's presence at the café"
            ],
            traits: [
                "Logical",
                "Empathetic",
                "Direct"
            ],
            objectives: [
                "Ensure family members’ well-being",
                "Uncover any underlying health concerns or secrets"
            ]
        },
        {
            name: "Henry Barker (The Private Investigator)",
            relationships: [
                "Hired by Andrew to investigate Charles",
                "Pretending to be a family guest"
            ],
            background: "Henry Barker is posing as a distant family guest while secretly working as a PI hired by Andrew to uncover Charles’s business shenanigans. A discreet and charming individual, Henry draws little attention to himself. His knack for digging up secrets has served him well. His presence during the cruise raises subtle questions, as he subtly maneuvers through conversations, attempting to obtain valuable insights for his employer.",
            alibi: {
                "beforeMurder": "At 6:30 PM, Henry was sighted casually chatting in the main hall.",
                "duringMurder": "During the murder at 8 PM, he claims he was observing the crowd in the dining room.",
                "afterMurder": "After the murder at 9:15 PM, Henry was noticed mingling on the promenade deck."
            },
            corroborates: [],
            traits: [
                "Observant",
                "Charming",
                "Secretive"
            ],
            objectives: [
                "Gather incriminating information about Charles",
                "Maintain his cover as a family friend"
            ]
        },
        {
            name: "Fiona Greenway (The Waitstaff and Witness)",
            relationships: [
                "Cruise staff member",
                "Unknowingly witnessed a key event linked to the mystery"
            ],
            background: "Fiona has worked aboard the Majestic Voyager for a few months and prides herself on her professionalism and attentive service. Known for her discretion and attentiveness, she recently observed an unusual encounter that might be crucial to the unfolding mystery. Balancing customer service with her strong sense of justice, Fiona continuously tries to piece together odd behaviors she’s noticed while remaining perfectly unobtrusive.",
            alibi: {
                "beforeMurder": "Before the murder at 6:55 PM, Fiona was serving drinks on the upper deck.",
                "duringMurder": "During the murder at 8 PM, she was preparing the dining room for the evening rush.",
                "afterMurder": "After the murder at 9 PM, Fiona was overseeing the clearing and cleaning of the tables."
            },
            corroborates: [
                "Henry Barker’s presence around the dining area"
            ],
            traits: [
                "Attentive",
                "Resourceful",
                "Discrete"
            ],
            objectives: [
                "Recollect interactions she witnessed",
                "Ensure justice without compromising her job"
            ]
        }
    ],
    murderAnnouncementScript: "Attention, passengers and crew of the Majestic Voyager! A troubling event has transpired during our voyage. Our esteemed passenger, Andrew Barkley, has been found lifeless in the grand library of our ship. Our onboard doctor, Victoria Collins, was the first to arrive at the scene after reports from Fiona Greenway, who noticed a commotion as she passed by during her rounds. Andrew was last seen arranging some books, a passion of his known to few outside his close circles. The library: a place of peace, now our central point of investigation, with its heavy scent of mahogany and a disturbing, newly broken vase. We must suspend normal activities briefly to allow for an investigation. Your cooperation is appreciated!",
    evidenceDescriptions: [
        "A broken vase near the body with shards scattered, some containing fingerprints yet to be identified.",
        "A note found in Andrew's pocket detailing a disagreement over a business deal, with traces of Charles' handwriting.",
        "A library book on ethical business practices left open beside Andrew, containing extensive annotations in Rachel's handwriting.",
        "A button from a child’s jacket under a nearby shelf, belonging to Michael, known for mischievous games around the ship.",
        "Footprints leading away from the scene, belonging to a rare pair of designer shoes that matches Henry's wardrobe."
    ],
    solutionScript: "The murder of Andrew Barkley was orchestrated by his long-standing rival and brother-in-law, Charles Appleton. Tension between the two had been mounting, fueled by disagreements over a business venture they were once considering. Andrew, seeking some downtime, stumbled across sensitive notes Charles left untended in the library. Fearing Andrew's competitive spirit might cost him both financially and reputationally, Charles confronted him. In a bout of rage, intensified by drinks at the casino, Charles knocked over a vase, causing a significant altercation that ended tragically. Michael, the mischievous troublemaker, witnessed the incident while hiding in the library, where he often played pranks on clueless passengers. His button was left behind as unintended evidence, and Fiona observed the crucial moment of confrontation through the window while going about her duties. Her testimony and the fingerprints on the vase ultimately revealed Charles’s involvement, with Henry's see-through charm and Fiona’s detailed recollection aiding in bringing the truth to light. Charles's motley yet determined facade finally crumbled when the cleverly cross-examined truths from both children and adults alike triangulated to reveal his guilt."
}