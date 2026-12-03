import type { Lesson } from "@/lib/types"

export const analyticalLessons: Lesson[] = [
  {
    id: "analytical-analogy",
    moduleId: "analytical",
    topic: "Word Analogy",
    title: "Match the relationship, not the letters",
    objectives: [
      "State the bridge sentence: A is to B as C is to ___ because ___.",
      "Handle double analogies where the first pair sets a category and the second pair tests it.",
    ],
    explanation:
      "A word analogy is a relationship puzzle. Author : Book means the first creates or owns the second. Find that same relation for the third word. Double analogies add a second pair; keep the rule identical across both lines. Personal practice only; these are not official CSC items.",
    rules: [
      "Write a short sentence before you look at choices.",
      "Function beats spelling: driver : vehicle is operator : machine.",
      "Eliminate answers whose relationship direction is reversed.",
    ],
    examples: [
      {
        prompt: "Teacher : Classroom :: Doctor : ___",
        steps: [
          "A teacher works in a classroom.",
          "A doctor works in a hospital or clinic.",
        ],
        answer: "Hospital",
      },
    ],
    mistakes: [
      "Picking words that merely appear together, not in the same role.",
      "Ignoring whether the first word acts on the second or the reverse.",
    ],
    practiceIds: ["analytical-q01", "analytical-q02"],
    order: 1,
  },
  {
    id: "analytical-assumptions",
    moduleId: "analytical",
    topic: "Identifying Assumptions and Conclusions",
    title: "Separate what must be true from what is merely said",
    objectives: [
      "List unstated premises that the argument needs to hold.",
      "Mark conclusions as claims the author wants you to accept, not as facts.",
    ],
    explanation:
      "Assumption items ask what the speaker must believe for the conclusion to follow. The conclusion is the main claim; assumptions fill gaps between evidence and that claim. If removing a statement makes the argument collapse, it was an assumption. Conclusion questions ask which sentence is the author's final point.",
    rules: [
      "Evidence supports; conclusions summarize or urge action.",
      "An assumption is unstated but necessary.",
      "A rephrased copy of the passage is rarely the hidden assumption.",
    ],
    examples: [
      {
        prompt:
          "\"We should post the schedule early because staff swap fewer shifts when they see it on Monday.\" Which is an assumption?",
        steps: [
          "Conclusion: post the schedule early.",
          "Evidence: fewer swaps when seen Monday.",
          "Hidden link: staff read the Monday posting before they arrange swaps.",
        ],
        answer: "Staff see the Monday posting before they arrange swaps.",
      },
    ],
    mistakes: [
      "Choosing a detail that is stated instead of an unstated bridge.",
      "Treating a conclusion as if it were evidence.",
    ],
    practiceIds: ["analytical-q06", "analytical-q07"],
    order: 2,
  },
  {
    id: "analytical-logic",
    moduleId: "analytical",
    topic: "Logic",
    title: "Syllogisms and valid inference",
    objectives: [
      "Distribute terms in a standard three-statement syllogism.",
      "Reject a choice when the middle term never links the two sides.",
    ],
    explanation:
      "Logic items often present two premises and ask what must follow. A valid conclusion cannot introduce a new term. The middle term must appear in both premises at least once. If one premise is negative, the conclusion cannot be positive without breaking the rule set.",
    rules: [
      "Circle distributed terms: all, none, some not.",
      "If both premises are affirmative, a negative conclusion is invalid.",
      "Diagram small sets when the wording is dense.",
    ],
    examples: [
      {
        prompt: "All clerks attend briefing. Maria is a clerk. What follows?",
        steps: [
          "Clerks ⊆ briefing attendees.",
          "Maria ∈ clerks.",
          "Therefore Maria attends briefing.",
        ],
        answer: "Maria attends briefing.",
      },
    ],
    mistakes: [
      "Reversing some and all.",
      "Assuming overlap that the premises never grant.",
    ],
    practiceIds: ["analytical-q11", "analytical-q12"],
    order: 3,
  },
  {
    id: "analytical-symbolic",
    moduleId: "analytical",
    topic: "Symbolic Logic and Abstract Reasoning",
    title: "Letters as placeholders",
    objectives: [
      "Translate If P then Q into diagrams or arrow notation.",
      "Spot the next shape in a rotation or reflection sequence.",
    ],
    explanation:
      "Symbolic logic compresses sentences into letters. Contrapositive of If P then Q is If not Q then not P; that form stays valid when the original does. Abstract reasoning rotates or reflects a motif; track one feature such as dot position instead of the whole figure.",
    rules: [
      "If P → Q does not mean If Q → P unless you are given equivalence.",
      "In shape series, note clock direction of rotation.",
      "Mirror rules flip left-right; rotation turns around a center.",
    ],
    examples: [
      {
        prompt: "If every open file is marked red, and this file is not red, what follows?",
        steps: [
          "Open → red.",
          "Contrapositive: not red → not open.",
          "This file is not red, so it is not open.",
        ],
        answer: "The file is not open.",
      },
    ],
    mistakes: [
      "Affirming the consequent: because it is red, assuming it must be open.",
      "Counting shapes when only orientation changed.",
    ],
    practiceIds: ["analytical-q16", "analytical-q17"],
    order: 4,
  },
  {
    id: "analytical-data",
    moduleId: "analytical",
    topic: "Data Interpretation",
    title: "Read the table before the question",
    objectives: [
      "Label rows and columns before calculating.",
      "Compare part to whole with the same unit.",
    ],
    explanation:
      "Data interpretation embeds a small table or tally in the prompt. Read headers, check units, then answer the specific comparison asked. Percent change uses new minus old, divided by old. Personal practice tables are fictional workplace numbers, not government statistics releases.",
    rules: [
      "Underline the exact year or category the question names.",
      "Add only values that share a row or column label.",
      "Round only at the end unless choices are far apart.",
    ],
    examples: [
      {
        prompt:
          "Table: Q1 visitors 120, Q2 150. What is the percent increase from Q1 to Q2?",
        steps: [
          "Increase = 150 − 120 = 30.",
          "Percent of base Q1: 30 ÷ 120 = 0.25 = 25%.",
        ],
        answer: "25%",
      },
    ],
    mistakes: [
      "Dividing by the larger number when the question names the earlier period as base.",
      "Summing percentages as if they were counts.",
    ],
    practiceIds: ["analytical-q21", "analytical-q22"],
    order: 5,
  },
]