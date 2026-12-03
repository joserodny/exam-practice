import type { Lesson } from "@/lib/types"

const note =
  "These are personal practice items, not official examination questions."

export const basicLessons: Lesson[] = [
  {
    id: "ba-number-sequences",
    moduleId: "basic-abstract",
    topic: "number sequences",
    title: "Count the step, then take one more",
    objectives: [
      "Write the gap between terms before looking at the choices.",
      "Keep a rule only when it works on every pair you were given.",
    ],
    explanation: `A number sequence is a rule you can check. Subtract neighbors. If the gap stays the same, add that gap once more. If the gap grows by a steady amount, extend that growth. If the terms are squares, the next term is the next square. ${note}`,
    rules: [
      "Compute two gaps before you choose.",
      "A rule must hold on every step you can see.",
      "The answer is the next term the rule produces.",
    ],
    examples: [
      {
        prompt: "3, 6, 12, 24, ?",
        steps: [
          "The gaps are 3, 6, and 12. Each gap doubles.",
          "The terms themselves also double: 3 × 2 = 6, 6 × 2 = 12, 12 × 2 = 24.",
          "24 × 2 = 48. Both readings agree.",
        ],
        answer: "48",
      },
    ],
    mistakes: [
      "Adding the first gap to the last term and stopping, even when later gaps differ.",
      "Picking an even number because the list looks even, with no rule.",
    ],
    practiceIds: ["ba-num-1", "ba-num-2", "ba-num-3", "ba-num-4", "ba-num-5"],
    order: 1,
  },
  {
    id: "ba-letter-sequences",
    moduleId: "basic-abstract",
    topic: "letter sequences",
    title: "Walk the alphabet by a counted step",
    objectives: [
      "Turn a letter step into a count you can check.",
      "Keep two walks separate when a pair of letters moves at once.",
    ],
    explanation: `Letters are a number line from A to Z. A step of +2 from B lands on D. A step of −1 from M lands on L. When the step grows, write each jump before you take the next one. In a pair, the first letter and the second letter can walk in opposite directions. ${note}`,
    rules: [
      "Write the alphabet positions if the jump is not obvious.",
      "A jump must fit every letter you were given.",
      "In a pair, solve one letter, then the other.",
    ],
    examples: [
      {
        prompt: "A, C, E, G, ?",
        steps: [
          "A to C skips B. That is a jump of 2.",
          "C to E and E to G are the same jump.",
          "G plus 2 letters is I.",
        ],
        answer: "I",
      },
    ],
    mistakes: [
      "Moving one letter when the list has been skipping.",
      "Letting the second letter of a pair follow the first letter's direction.",
    ],
    practiceIds: ["ba-let-1", "ba-let-2", "ba-let-3", "ba-let-4", "ba-let-5"],
    order: 2,
  },
  {
    id: "ba-arithmetic-patterns",
    moduleId: "basic-abstract",
    topic: "arithmetic patterns",
    title: "Name the addition before you pick",
    objectives: [
      "Tell a steady sum from a sum that uses the two previous terms.",
      "Extend a climbing gap by the same climb.",
    ],
    explanation: `Arithmetic patterns are built from adding or subtracting. Sometimes the same number is added every time. Sometimes each term is the two terms before it, added. Sometimes the amount you add grows by 1. Write the operation in words, then do it once on the last term. ${note}`,
    rules: [
      "A steady gap is one addition.",
      "If each term is the sum of the two before it, add those two.",
      "If the gaps are 1, 2, 3, 4, the next gap is 5.",
    ],
    examples: [
      {
        prompt: "4, 7, 11, 16, ?",
        steps: [
          "The gaps are 3, 4, and 5.",
          "Each gap is 1 larger than the gap before it.",
          "The next gap is 6. 16 + 6 = 22.",
        ],
        answer: "22",
      },
    ],
    mistakes: [
      "Using only the first gap when the gaps are changing.",
      "Adding all the terms in the list instead of the two the rule names.",
    ],
    practiceIds: ["ba-ari-1", "ba-ari-2", "ba-ari-3", "ba-ari-4", "ba-ari-5"],
    order: 3,
  },
  {
    id: "ba-geometric-patterns",
    moduleId: "basic-abstract",
    topic: "geometric patterns",
    title: "Multiply, or repeat the shape group",
    objectives: [
      "Find a factor that carries every term to the next.",
      "Read a row of marks as a repeating group.",
    ],
    explanation: `A geometric number pattern multiplies or divides by the same factor. 3, 6, 12, 24 doubles each time. A geometric picture pattern repeats a group, or grows a group by one shape. Count the group before you guess the next mark. The figure is drawn. Do not replace it with a typed symbol. ${note}`,
    rules: [
      "Divide a term by the one before it. The factor should match the next pair.",
      "A repeating row is a short group copied again.",
      "A growing picture adds one shape to the next group.",
    ],
    examples: [
      {
        prompt: "5, 10, 20, 40, ?",
        steps: [
          "10 ÷ 5 = 2, and 20 ÷ 10 = 2.",
          "The factor is 2 on every step.",
          "40 × 2 = 80.",
        ],
        answer: "80",
      },
    ],
    mistakes: [
      "Adding the first gap when the terms are actually doubling.",
      "Counting every shape on the page as one group.",
    ],
    practiceIds: ["ba-geo-1", "ba-geo-2", "ba-geo-3", "ba-geo-4", "ba-geo-5"],
    order: 4,
  },
  {
    id: "ba-odd-one-out",
    moduleId: "basic-abstract",
    topic: "odd-one-out",
    title: "Name every solid, then find the stranger",
    objectives: [
      "Name each solid before comparing them.",
      "Pick the solid whose name is not shared.",
    ],
    explanation: `Odd one out is a naming job. Say sphere, box, cone, cylinder, or ring for each solid in the figure. The brass solid is the one that does not share the others' name. Color marks it. Color is not itself the rule. ${note}`,
    rules: [
      "Name the geometry, not the color, first.",
      "Three of a kind and one stranger means the stranger is the answer.",
      "A ring has a hole. A cylinder has flat ends and no hole through the side.",
    ],
    examples: [
      {
        prompt: "Three spheres sit in a row with one box.",
        steps: [
          "Name the round solids: sphere, sphere, sphere.",
          "Name the remaining solid: box.",
          "The box is the only name that appears once.",
        ],
        answer: "The box is the odd solid.",
      },
    ],
    mistakes: [
      "Choosing the brass solid because brass is bright, without naming the others.",
      "Calling a cylinder a cone because both can stand upright.",
    ],
    practiceIds: ["ba-odd-1", "ba-odd-2", "ba-odd-3", "ba-odd-4", "ba-odd-5"],
    order: 5,
  },
  {
    id: "ba-shape-recognition",
    moduleId: "basic-abstract",
    topic: "shape recognition",
    title: "Name the solid from its parts",
    objectives: [
      "Match a drawn solid to sphere, box, cone, cylinder, or ring.",
      "Use a point, a flat face, or a hole as the clue.",
    ],
    explanation: `Recognition starts with one feature. A point and a round base make a cone. Two flat ends and a round wall make a cylinder. Square faces make a box. A ball is a sphere. A hole through the center makes a ring. The figure shows the solid. The words only ask you to name it. ${note}`,
    rules: [
      "Look for a point before you look for color.",
      "A hole through the center is a ring, not a cylinder.",
      "A turn does not rename the solid.",
    ],
    examples: [
      {
        prompt: "A solid has a point at the top and a round base.",
        steps: [
          "The point rules out sphere, box, and cylinder.",
          "The round base rules out a pyramid story we are not using.",
          "Point plus round base is a cone.",
        ],
        answer: "A cone.",
      },
    ],
    mistakes: [
      "Calling every round solid a sphere.",
      "Calling a ring a cylinder because both are round.",
    ],
    practiceIds: ["ba-rec-1", "ba-rec-2", "ba-rec-3", "ba-rec-4", "ba-rec-5"],
    order: 6,
  },
  {
    id: "ba-shape-rotation",
    moduleId: "basic-abstract",
    topic: "shape rotation",
    title: "A turn changes the pose, not the solid",
    objectives: [
      "Say what a quarter turn does to a cone, a box, a cylinder, or a ring.",
      "Point to the solid that was turned.",
    ],
    explanation: `Rotation turns a solid. A quarter turn can lay a cone on its side or tip a ring. The brass solid, when the item asks which one moved, is the one that shows that turn. After the turn it is still the same kind of solid, and a ring still has its hole. ${note}`,
    rules: [
      "Name the solid first.",
      "A quarter turn is one right angle, not a new shape.",
      "Compare an upright copy with a turned copy when both are drawn.",
    ],
    examples: [
      {
        prompt: "A cone points up. It is turned a quarter turn.",
        steps: [
          "The point leaves the upright position.",
          "The solid still has a point and a round base.",
          "It is still a cone.",
        ],
        answer: "Still a cone, now on its side.",
      },
    ],
    mistakes: [
      "Deciding a sideways cone has become a cylinder.",
      "Treating a turn as a mirror.",
    ],
    practiceIds: ["ba-rot-1", "ba-rot-2", "ba-rot-3", "ba-rot-4", "ba-rot-5"],
    order: 7,
  },
  {
    id: "ba-shape-reflection",
    moduleId: "basic-abstract",
    topic: "shape reflection",
    title: "A mirror flips the lean",
    objectives: [
      "Tell a mirror flip from a turn.",
      "See that a reflected solid keeps its name.",
    ],
    explanation: `A reflection flips a solid across a line. If a cone leans right, its mirror leans left. In these figures the brass solid is the mirrored one when the item asks for the mirror. The flip does not turn a cone into a cylinder or a box into a sphere. ${note}`,
    rules: [
      "A mirror flips. A turn spins.",
      "Match the tilt first, then see which copy is flipped.",
      "The kind of solid stays the same.",
    ],
    examples: [
      {
        prompt: "A cone leans to one side. A second cone is its mirror.",
        steps: [
          "Both are cones.",
          "The second lean is the first lean sent to the other side.",
          "That change is a reflection, not a new solid.",
        ],
        answer: "The second cone is the mirror.",
      },
    ],
    mistakes: [
      "Calling every change a rotation.",
      "Thinking a mirror removes a face or fills a hole.",
    ],
    practiceIds: ["ba-ref-1", "ba-ref-2", "ba-ref-3", "ba-ref-4", "ba-ref-5"],
    order: 8,
  },
  {
    id: "ba-pattern-identification",
    moduleId: "basic-abstract",
    topic: "pattern identification",
    title: "Say the repeating unit out loud",
    objectives: [
      "State a number rule or a letter rule in one sentence.",
      "State a shape group, then continue it.",
    ],
    explanation: `Pattern identification is the same habit as the earlier lists: say the unit that repeats. The unit might be add 7, or a letter pair stepping through the alphabet, or ball then box then cone. Once the unit is spoken, apply it once. ${note}`,
    rules: [
      "Say the unit before you look at the choices.",
      "A picture row is a group, not a pile.",
      "Double then add 1 is one unit. Check it on two steps.",
    ],
    examples: [
      {
        prompt: "2, 4, 8, 16, ?",
        steps: [
          "4 ÷ 2 = 2 and 8 ÷ 4 = 2.",
          "The unit is ×2.",
          "16 × 2 = 32.",
        ],
        answer: "32",
      },
    ],
    mistakes: [
      "Describing the list as increasing without saying by how much.",
      "Starting the next shape group in the middle.",
    ],
    practiceIds: ["ba-pat-1", "ba-pat-2", "ba-pat-3", "ba-pat-4", "ba-pat-5"],
    order: 9,
  },
  {
    id: "ba-logical-relationships",
    moduleId: "basic-abstract",
    topic: "basic logical relationships",
    title: "Use the rule only in the direction it points",
    objectives: [
      "Apply all, some, none, and if-then to the case you were given.",
      "Refuse a conclusion the statements do not support.",
    ],
    explanation: `A logical item gives you a rule and a fact. All pens in the cup are blue, and this pen is in the cup, so this pen is blue. If-then runs forward: if the bell rings, the class stands, and the bell rings, so the class stands. It does not run backward: a filed form was not proved to be signed. Some plus all gives some, not all. ${note}`,
    rules: [
      "All plus a member gives the trait.",
      "None plus a member rules the trait out.",
      "Do not reverse an if-then.",
      "Some clerks who are auditors inherit what all auditors have.",
    ],
    examples: [
      {
        prompt: "All clerks are staff. Ben is a clerk. What follows?",
        steps: [
          "The rule covers every clerk.",
          "Ben is in that group.",
          "Ben is staff.",
        ],
        answer: "Ben is staff.",
      },
    ],
    mistakes: [
      "Reversing if-then because the result is true.",
      "Turning some into all.",
    ],
    practiceIds: ["ba-log-1", "ba-log-2", "ba-log-3", "ba-log-4", "ba-log-5"],
    order: 10,
  },
]
