import type { Lesson } from "@/lib/types"

export const numericalLessons: Lesson[] = [
  {
    id: "numerical-operations",
    moduleId: "numerical",
    topic: "Basic Operations",
    title: "Add, subtract, multiply, and divide with confidence",
    objectives: [
      "Carry and borrow across whole numbers without losing place value.",
      "Combine fractions and decimals in one expression using order of operations.",
    ],
    explanation:
      "Basic operations test whether you can keep place value straight and follow PEMDAS: parentheses, exponents, multiplication and division left to right, then addition and subtraction left to right. On a civil-service style sheet the trap is rushing the last step: you divide first when addition sits in the same line. Personal practice only; these are not official examination items.",
    rules: [
      "Align digits by place value before adding or subtracting.",
      "Multiply before you add unless parentheses say otherwise.",
      "When dividing, estimate first so a misplaced decimal shows up immediately.",
    ],
    examples: [
      {
        prompt: "Compute 48 + 37.",
        steps: [
          "Add ones: 8 + 7 = 15, write 5 and carry 1.",
          "Add tens: 4 + 3 + 1 = 8.",
        ],
        answer: "85",
      },
      {
        prompt: "Compute 7 × 8 + 6.",
        steps: [
          "Multiply first: 7 × 8 = 56.",
          "Add 6: 56 + 6 = 62.",
        ],
        answer: "62",
      },
    ],
    mistakes: [
      "Adding before multiplying in an expression with both.",
      "Dropping a carried digit when columns do not line up.",
    ],
    practiceIds: ["numerical-q01", "numerical-q02", "numerical-q03"],
    order: 1,
  },
  {
    id: "numerical-worded",
    moduleId: "numerical",
    topic: "Worded Problems",
    title: "Turn a sentence into one equation",
    objectives: [
      "Name the unknown and write units beside every number you copy.",
      "Check whether the answer should be smaller or larger than the starting amount.",
    ],
    explanation:
      "Worded problems reward a short translation: what you know, what you need, which operation connects them. Rate problems use distance equals rate times time. Unit-price problems divide total cost by count. Always carry units; if the story ends in pesos per notebook, an answer in notebooks per peso signals a flipped division.",
    rules: [
      "Sketch one line: known → operation → unknown.",
      "For equal groups, division splits a total; multiplication finds a total from equal parts.",
      "Convert minutes to hours before speed problems when the rate is in km per hour.",
    ],
    examples: [
      {
        prompt: "Five identical notebooks cost ₱175. What is the price of one notebook?",
        steps: [
          "Total cost ÷ count: 175 ÷ 5.",
          "175 ÷ 5 = 35.",
        ],
        answer: "₱35 per notebook",
      },
      {
        prompt: "A clerk bikes 12 km in 40 minutes. What is the average speed in km per hour?",
        steps: [
          "40 minutes = 40/60 hour = 2/3 hour.",
          "Speed = 12 ÷ (2/3) = 12 × (3/2) = 18 km/h.",
        ],
        answer: "18 km/h",
      },
    ],
    mistakes: [
      "Using the wrong operation because the nouns sound alike.",
      "Reporting minutes per km when the question asks km per hour.",
    ],
    practiceIds: ["numerical-q08", "numerical-q09", "numerical-q10"],
    order: 2,
  },
  {
    id: "numerical-series",
    moduleId: "numerical",
    topic: "Number Series and Sequence",
    title: "Spot the rule and extend the pattern",
    objectives: [
      "Test a constant difference for arithmetic sequences.",
      "Test a constant ratio for geometric sequences before mixing rules.",
    ],
    explanation:
      "Series items hide a repeating change between neighbors. Subtract consecutive terms; if the gap is steady, you have an arithmetic sequence. Divide consecutive terms; if the ratio is steady, you have a geometric sequence. Some sheets alternate add and multiply; write the gap on the margin until a rule repeats twice.",
    rules: [
      "First differences reveal constant addition.",
      "First ratios reveal constant multiplication.",
      "If two rules compete, favor the one that fits every term shown, not only the last pair.",
    ],
    examples: [
      {
        prompt: "Find the next term: 2, 5, 8, 11, ___.",
        steps: [
          "Gaps: +3, +3, +3.",
          "Add 3 to 11.",
        ],
        answer: "14",
      },
      {
        prompt: "Find the next term: 3, 6, 12, 24, ___.",
        steps: [
          "Ratios: ×2, ×2, ×2.",
          "Multiply 24 by 2.",
        ],
        answer: "48",
      },
    ],
    mistakes: [
      "Multiplying when the differences are already constant.",
      "Guessing a pattern that breaks the earliest term.",
    ],
    practiceIds: ["numerical-q15", "numerical-q16", "numerical-q17"],
    order: 3,
  },
]