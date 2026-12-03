import type { Lesson } from "@/lib/types"

const note =
  "These are personal practice items, not official examination questions."

export const advancedLessons: Lesson[] = [
  {
    id: "aa-complex-numbers",
    moduleId: "advanced-abstract",
    topic: "complex number sequences",
    title: "Let the gap have its own rule",
    objectives: [
      "Write a second list made of the gaps.",
      "Apply a growing multiplier one step past the last term.",
    ],
    explanation: `A harder number list often hides the rule in the gaps, or in a multiplier that climbs. Write those gaps. If they grow by 2, the next gap grows by 2 as well. If each term is multiplied by 2, then 3, then 4, the next multiplier is the next whole number. ${note}`,
    rules: [
      "Make a gap list before you invent a new story.",
      "A climbing multiplier uses the next integer.",
      "Check the rule on the earliest pair, not only the last.",
    ],
    examples: [
      {
        prompt: "1, 2, 4, 7, 11, ?",
        steps: [
          "The gaps are 1, 2, 3, and 4.",
          "The gaps climb by 1.",
          "The next gap is 5. 11 + 5 = 16.",
        ],
        answer: "16",
      },
    ],
    mistakes: [
      "Adding the first gap to the last term when the gaps have been growing.",
      "Multiplying by the same factor when the factor has been climbing.",
    ],
    practiceIds: ["aa-cns-1", "aa-cns-2"],
    order: 1,
  },
  {
    id: "aa-multiple-rules",
    moduleId: "advanced-abstract",
    topic: "multiple-rule sequences",
    title: "Two operations, taking turns",
    objectives: [
      "Separate an alternating list into two operations.",
      "Apply the operation that is due next.",
    ],
    explanation: `Some lists use two rules in turn. One step adds, the next multiplies, then the add returns. Write the operation under each gap. The next term uses the operation that continues the alternation. ${note}`,
    rules: [
      "Label each step + or × before you choose.",
      "The labels should alternate.",
      "Do only the next label, once.",
    ],
    examples: [
      {
        prompt: "5, 6, 12, 13, 26, ?",
        steps: [
          "5 + 1 = 6, then 6 × 2 = 12.",
          "12 + 1 = 13, then 13 × 2 = 26.",
          "The next operation is +1. 26 + 1 = 27.",
        ],
        answer: "27",
      },
    ],
    mistakes: [
      "Repeating the last operation because it is the one you just saw.",
      "Applying both operations to the last term.",
    ],
    practiceIds: ["aa-mrs-1", "aa-mrs-2"],
    order: 2,
  },
  {
    id: "aa-letter-patterns",
    moduleId: "advanced-abstract",
    topic: "advanced letter patterns",
    title: "Let the letter jump grow",
    objectives: [
      "Turn a letter list into jump sizes.",
      "Extend a jump that grows, including a jump that runs backward.",
    ],
    explanation: `Advanced letter lists rarely skip by a fixed 1. Write how many places each letter moved. If those jumps are 2, 3, 4, 5, the next jump is 6. The same idea runs backward from Z: the steps get longer toward A. ${note}`,
    rules: [
      "Convert the letters to positions when the jump is longer than 1.",
      "A growing jump adds one more place than the previous jump.",
      "A backward list still has a jump size.",
    ],
    examples: [
      {
        prompt: "B, D, G, K, P, ?",
        steps: [
          "B to D is +2, D to G is +3, G to K is +4, K to P is +5.",
          "The jumps climb by 1.",
          "The next jump is +6. P plus 6 letters is V.",
        ],
        answer: "V",
      },
    ],
    mistakes: [
      "Using the first jump for the whole list.",
      "Moving forward when the letters have been walking back.",
    ],
    practiceIds: ["aa-let-1", "aa-let-2"],
    order: 3,
  },
  {
    id: "aa-visual-matrices",
    moduleId: "advanced-abstract",
    topic: "visual matrices",
    title: "Read the row, then fill the empty cell",
    objectives: [
      "State the order of solids in a finished row.",
      "Copy a mirror relationship into the empty cell.",
    ],
    explanation: `A matrix is a grid with one cell left empty. Read a finished row from left to right and reuse that order. When the right-hand solid is the mirror of the left-hand solid, the empty right-hand cell is the mirror of the solid beside it. The figure shows the solids. The empty place is the one not drawn. ${note}`,
    rules: [
      "Finish one row in words before you look at the choices.",
      "A mirror pair copies the relationship, not the top shape.",
      "The missing solid is the one the row still needs.",
    ],
    examples: [
      {
        prompt: "A finished row reads box, sphere, cone. The next row reads box, sphere, and a blank.",
        steps: [
          "The finished row ends on a cone.",
          "The next row has already placed the box and the sphere.",
          "The blank takes the cone.",
        ],
        answer: "A cone.",
      },
    ],
    mistakes: [
      "Copying the solid above the blank when the row has its own order.",
      "Ignoring a mirror and matching only the left-hand shape.",
    ],
    practiceIds: ["aa-mat-1", "aa-mat-2"],
    order: 4,
  },
  {
    id: "aa-nonverbal",
    moduleId: "advanced-abstract",
    topic: "non-verbal reasoning",
    title: "Say the odd solid, or the next solid",
    objectives: [
      "Find the solid whose name appears once.",
      "Continue a two-solid repeat.",
    ],
    explanation: `Non-verbal items are figures with a rule you can say. Either one solid does not share the others' name, and that solid is marked in brass, or a short row repeats and you name the solid that continues it. Look at the drawing, then answer in words. ${note}`,
    rules: [
      "Name every solid.",
      "The brass solid is the odd one when the others match each other.",
      "A two-shape repeat continues with the shape that is due.",
    ],
    examples: [
      {
        prompt: "Three boxes are drawn with one cone.",
        steps: [
          "Three names match: box.",
          "One name does not: cone.",
          "The cone is the odd solid.",
        ],
        answer: "The cone.",
      },
    ],
    mistakes: [
      "Choosing a solid because it sits at the end of the row.",
      "Continuing a pair by repeating the last solid.",
    ],
    practiceIds: ["aa-nvr-1", "aa-nvr-2"],
    order: 5,
  },
  {
    id: "aa-transformations",
    moduleId: "advanced-abstract",
    topic: "shape transformations",
    title: "Name the change: turn or mirror",
    objectives: [
      "Decide whether the brass solid was turned or mirrored.",
      "Reject a change that would rename the solid.",
    ],
    explanation: `A transformation item shows a graphite solid and a brass solid. Ask one question: did the point turn, or did the lean flip? A quarter turn aims the point a different way without mirroring it. A mirror keeps the same tilt amount and swaps the side. Neither change renames the solid. ${note}`,
    rules: [
      "Turn and mirror are different changes.",
      "Compare the graphite solid with the brass solid.",
      "The kind of solid stays.",
    ],
    examples: [
      {
        prompt: "A cone points up. Beside it, a cone points to the side.",
        steps: [
          "Both are cones.",
          "The point moved by a right angle.",
          "The change is a quarter turn.",
        ],
        answer: "A quarter turn.",
      },
    ],
    mistakes: [
      "Calling a flipped lean a turn.",
      "Calling a turned cone a cylinder.",
    ],
    practiceIds: ["aa-trn-1", "aa-trn-2"],
    order: 6,
  },
  {
    id: "aa-rotational-patterns",
    moduleId: "advanced-abstract",
    topic: "rotational patterns",
    title: "Count quarter turns along the row",
    objectives: [
      "Count how many quarter turns separate the first solid from the brass solid.",
      "Keep a ring a ring after it is tipped.",
    ],
    explanation: `Rotational patterns step by a quarter turn. The first cone points up, the next has turned once, the next twice, and the brass cone has turned three times. A tipped ring still has its hole. Count the steps. Do not rename the solid. ${note}`,
    rules: [
      "Each step in the row is one quarter turn unless the figure shows otherwise.",
      "Three steps from the first cone is three quarter turns.",
      "Tipping a ring does not close the hole.",
    ],
    examples: [
      {
        prompt: "Four cones. Each one is a quarter turn past the cone on its left. The last is brass.",
        steps: [
          "The first cone is the start, zero extra turns.",
          "The second is one quarter, the third is a half.",
          "The brass cone is three quarter turns from the first.",
        ],
        answer: "Three quarter turns.",
      },
    ],
    mistakes: [
      "Counting the brass cone as a mirror because it is marked.",
      "Saying a tipped ring has lost its hole.",
    ],
    practiceIds: ["aa-rot-1", "aa-rot-2"],
    order: 7,
  },
  {
    id: "aa-symmetry",
    moduleId: "advanced-abstract",
    topic: "symmetry",
    title: "The mirror keeps the solid's name",
    objectives: [
      "Pick the solid that is the flipped copy.",
      "State what a mirror does not change.",
    ],
    explanation: `Symmetry in this desk means a mirror pair. The graphite solid is the original lean. The brass solid is that lean flipped. The pair matches in kind: cone stays cone, box stays box. The flip is the symmetry. ${note}`,
    rules: [
      "The flipped lean is the mirror.",
      "Matching leans with no flip are the same pose, not a mirror pair.",
      "The name of the solid stays.",
    ],
    examples: [
      {
        prompt: "A cone leans right. Its pair leans left by the same amount.",
        steps: [
          "The amount of lean matches.",
          "The side of the lean is swapped.",
          "The left-leaning cone is the mirror.",
        ],
        answer: "The flipped cone is the mirror.",
      },
    ],
    mistakes: [
      "Picking the original because you saw it first.",
      "Thinking a mirrored box has become a sphere.",
    ],
    practiceIds: ["aa-sym-1", "aa-sym-2"],
    order: 8,
  },
  {
    id: "aa-spatial",
    moduleId: "advanced-abstract",
    topic: "spatial reasoning",
    title: "Say which solid is above, or to the left",
    objectives: [
      "Use the drawing's up and down.",
      "Use the viewer's left and right.",
    ],
    explanation: `Spatial items here ask for position. Above means higher in the figure. Left means the viewer's left. Name the solid that sits there. Both solids are graphite, so color is not the clue. ${note}`,
    rules: [
      "Above is toward the top of the figure.",
      "Left is the viewer's left.",
      "Name the solid after you find the place.",
    ],
    examples: [
      {
        prompt: "A cone is drawn over a cylinder.",
        steps: [
          "Find the higher solid.",
          "The higher solid has a point.",
          "That solid is the cone.",
        ],
        answer: "The cone is above.",
      },
    ],
    mistakes: [
      "Calling the lower solid the one on top because it looks larger.",
      "Swapping left and right.",
    ],
    practiceIds: ["aa-spa-1", "aa-spa-2"],
    order: 9,
  },
  {
    id: "aa-pattern-completion",
    moduleId: "advanced-abstract",
    topic: "logical pattern completion",
    title: "Finish the rule you can check twice",
    objectives: [
      "Test ×2 + 1 on more than one step.",
      "Produce the next term from the last term only after the rule holds.",
    ],
    explanation: `Pattern completion still wants one rule. A common hard rule is double, then add 1. Test it from the first term to the second, and from the second to the third. If both hold, use it on the last term. ${note}`,
    rules: [
      "A rule must survive two checks.",
      "×2 + 1 uses the last term, not the sum of the whole list.",
      "Write the arithmetic before you read the choices.",
    ],
    examples: [
      {
        prompt: "3, 7, 15, 31, ?",
        steps: [
          "3 × 2 + 1 = 7.",
          "7 × 2 + 1 = 15, and 15 × 2 + 1 = 31.",
          "31 × 2 + 1 = 63.",
        ],
        answer: "63",
      },
    ],
    mistakes: [
      "Adding the gaps as if they were steady.",
      "Doubling without the +1.",
    ],
    practiceIds: ["aa-lpc-1"],
    order: 10,
  },
  {
    id: "aa-deductive",
    moduleId: "advanced-abstract",
    topic: "complex deductive reasoning",
    title: "When the result fails, the cause fails",
    objectives: [
      "Use an if-then rule forward when the cause happened.",
      "Use it backward only when the result did not happen.",
    ],
    explanation: `Deductive items chain a rule to a person. If every late officer files a note, and Dina filed no note, Dina is not late. The missing result rules out the cause. Do not invent a fact the statements never gave you. ${note}`,
    rules: [
      "If the cause is true, the result is true.",
      "If the result is false, the cause is false.",
      "A label the prompt already gave, such as officer, stays.",
    ],
    examples: [
      {
        prompt: "If the gate is shut, the lamp is on. The lamp is off. What follows?",
        steps: [
          "The result, lamp on, did not happen.",
          "So the cause did not happen.",
          "The gate is not shut.",
        ],
        answer: "The gate is not shut.",
      },
    ],
    mistakes: [
      "Concluding the cause from the result when the result did happen.",
      "Dropping a fact the prompt already stated.",
    ],
    practiceIds: ["aa-ded-1"],
    order: 11,
  },
]
