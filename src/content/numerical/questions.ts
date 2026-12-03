import type { Difficulty, Question } from "@/lib/types"

type Letter = "a" | "b" | "c" | "d"

const letters: Letter[] = ["a", "b", "c", "d"]

type McqDraft = {
  id: string
  topic: string
  difficulty: Difficulty
  prompt: string
  choices: [string, string, string, string]
  correct: Letter
  hint: string
  explanation: string
}

function mcq(draft: McqDraft): Question {
  return {
    id: draft.id,
    moduleId: "numerical",
    topic: draft.topic,
    difficulty: draft.difficulty,
    kind: "mcq",
    prompt: draft.prompt,
    choices: letters.map((id, index) => ({ id, text: draft.choices[index] })),
    correctChoiceId: draft.correct,
    hint: draft.hint,
    explanation: `${draft.explanation} Personal practice only; not an official CSC item.`,
  }
}

export const numericalQuestions: Question[] = [
  mcq({
    id: "numerical-q01",
    topic: "Basic Operations",
    difficulty: "beginner",
    prompt: "What is 48 + 37?",
    choices: ["75", "85", "82", "95"],
    correct: "b",
    hint: "Add ones first, then tens with any carry.",
    explanation: "8 + 7 = 15, write 5 carry 1; 4 + 3 + 1 = 8. The sum is 85.",
  }),
  mcq({
    id: "numerical-q02",
    topic: "Basic Operations",
    difficulty: "beginner",
    prompt: "What is 312 − 189?",
    choices: ["123", "133", "113", "223"],
    correct: "a",
    hint: "Borrow from the tens column when ones cannot subtract.",
    explanation: "312 − 189: ones need borrow → 12 − 9 = 3; tens 0 → borrow → 10 − 8 = 2; hundreds 2 − 1 = 1. Result 123.",
  }),
  mcq({
    id: "numerical-q03",
    topic: "Basic Operations",
    difficulty: "beginner",
    prompt: "What is 15 × 24?",
    choices: ["260", "340", "360", "380"],
    correct: "c",
    hint: "Split 24 into 20 + 4 or use standard multiplication.",
    explanation: "15 × 24 = 15 × (20 + 4) = 300 + 60 = 360.",
  }),
  mcq({
    id: "numerical-q04",
    topic: "Basic Operations",
    difficulty: "beginner",
    prompt: "What is 144 ÷ 12?",
    choices: ["10", "11", "12", "14"],
    correct: "c",
    hint: "How many twelves fit in 144?",
    explanation: "12 × 12 = 144, so 144 ÷ 12 = 12.",
  }),
  mcq({
    id: "numerical-q05",
    topic: "Basic Operations",
    difficulty: "intermediate",
    prompt: "What is 2.5 + 3.75?",
    choices: ["5.25", "6.00", "6.25", "6.50"],
    correct: "c",
    hint: "Line up decimal points.",
    explanation: "2.50 + 3.75 = 6.25.",
  }),
  mcq({
    id: "numerical-q06",
    topic: "Basic Operations",
    difficulty: "intermediate",
    prompt: "What is 1,000 − 347?",
    choices: ["653", "663", "643", "753"],
    correct: "a",
    hint: "Borrow across zeros carefully.",
    explanation: "1,000 − 347 = 653.",
  }),
  mcq({
    id: "numerical-q07",
    topic: "Basic Operations",
    difficulty: "intermediate",
    prompt: "What is 7 × 8 + 6?",
    choices: ["56", "62", "70", "76"],
    correct: "b",
    hint: "Multiply before adding.",
    explanation: "7 × 8 = 56; 56 + 6 = 62.",
  }),
  mcq({
    id: "numerical-q08",
    topic: "Worded Problems",
    difficulty: "beginner",
    prompt: "Five identical notebooks cost ₱175. How much is one notebook?",
    choices: ["₱30", "₱32", "₱35", "₱40"],
    correct: "c",
    hint: "Divide total cost by the number of notebooks.",
    explanation: "175 ÷ 5 = 35 pesos per notebook.",
  }),
  mcq({
    id: "numerical-q09",
    topic: "Worded Problems",
    difficulty: "intermediate",
    prompt:
      "A clerk bikes 12 km in 40 minutes. What is the average speed in km per hour?",
    choices: ["12 km/h", "15 km/h", "18 km/h", "20 km/h"],
    correct: "c",
    hint: "Convert 40 minutes to hours, then divide distance by time in hours.",
    explanation: "40 min = 2/3 h. Speed = 12 ÷ (2/3) = 18 km/h.",
  }),
  mcq({
    id: "numerical-q10",
    topic: "Worded Problems",
    difficulty: "intermediate",
    prompt:
      "A room has 8 rows with 12 chairs each. After a meeting, 15 chairs are empty. How many chairs were occupied?",
    choices: ["81", "96", "91", "101"],
    correct: "a",
    hint: "Total chairs minus empty chairs.",
    explanation: "8 × 12 = 96 total; 96 − 15 = 81 occupied.",
  }),
  mcq({
    id: "numerical-q11",
    topic: "Worded Problems",
    difficulty: "advanced",
    prompt:
      "An employee earns ₱450 per day. How much is earned in 22 working days?",
    choices: ["₱9,700", "₱9,800", "₱9,900", "₱10,000"],
    correct: "c",
    hint: "Multiply daily rate by number of days.",
    explanation: "450 × 22 = 9,900.",
  }),
  mcq({
    id: "numerical-q12",
    topic: "Worded Problems",
    difficulty: "advanced",
    prompt:
      "Files are stacked 3.5 cm thick per 25 sheets. How thick is a stack of 200 sheets?",
    choices: ["24 cm", "26 cm", "28 cm", "30 cm"],
    correct: "c",
    hint: "Find how many 25-sheet groups fit in 200, then multiply thickness.",
    explanation: "200 ÷ 25 = 8 groups; 8 × 3.5 = 28 cm.",
  }),
  mcq({
    id: "numerical-q13",
    topic: "Worded Problems",
    difficulty: "beginner",
    prompt:
      "If 3 pens cost ₱54, what is the cost of 7 pens at the same unit price?",
    choices: ["₱108", "₱119", "₱126", "₱162"],
    correct: "c",
    hint: "Find price of one pen first.",
    explanation: "One pen: 54 ÷ 3 = ₱18; 7 pens: 18 × 7 = ₱126.",
  }),
  mcq({
    id: "numerical-q14",
    topic: "Worded Problems",
    difficulty: "intermediate",
    prompt:
      "A supplier delivers 48 boxes on Monday and 37 on Wednesday. If 19 boxes remain in the warehouse from before, how many boxes are on hand after Wednesday?",
    choices: ["94", "104", "114", "124"],
    correct: "b",
    hint: "Add all deliveries plus the starting stock.",
    explanation: "19 + 48 + 37 = 104 boxes.",
  }),
  mcq({
    id: "numerical-q15",
    topic: "Number Series and Sequence",
    difficulty: "beginner",
    prompt: "What number comes next? 2, 5, 8, 11, ___",
    choices: ["12", "13", "14", "15"],
    correct: "c",
    hint: "Subtract neighbors; look for a constant gap.",
    explanation: "Each term increases by 3: 11 + 3 = 14.",
  }),
  mcq({
    id: "numerical-q16",
    topic: "Number Series and Sequence",
    difficulty: "beginner",
    prompt: "What number comes next? 3, 6, 12, 24, ___",
    choices: ["30", "36", "42", "48"],
    correct: "d",
    hint: "Divide each term by the previous one.",
    explanation: "Each term doubles: 24 × 2 = 48.",
  }),
  mcq({
    id: "numerical-q17",
    topic: "Number Series and Sequence",
    difficulty: "intermediate",
    prompt: "What number comes next? 1, 4, 9, 16, 25, ___",
    choices: ["30", "32", "36", "49"],
    correct: "c",
    hint: "These are perfect squares.",
    explanation: "1², 2², 3², 4², 5² — next is 6² = 36.",
  }),
  mcq({
    id: "numerical-q18",
    topic: "Number Series and Sequence",
    difficulty: "intermediate",
    prompt: "What number comes next? 50, 45, 41, 38, ___",
    choices: ["34", "35", "36", "37"],
    correct: "c",
    hint: "Second differences may stabilize.",
    explanation: "Gaps: −5, −4, −3 — subtracting one less each time; next gap −2: 38 − 2 = 36.",
  }),
  mcq({
    id: "numerical-q19",
    topic: "Number Series and Sequence",
    difficulty: "advanced",
    prompt: "What number comes next? 2, 3, 5, 8, 13, ___",
    choices: ["18", "19", "20", "21"],
    correct: "d",
    hint: "Each term may sum the two before it.",
    explanation: "Fibonacci-style: 8 + 13 = 21.",
  }),
  mcq({
    id: "numerical-q20",
    topic: "Number Series and Sequence",
    difficulty: "advanced",
    prompt: "What number comes next? 81, 27, 9, 3, ___",
    choices: ["0", "1", "2", "3"],
    correct: "b",
    hint: "Divide each term by the previous one.",
    explanation: "Each term is ÷3: 3 ÷ 3 = 1.",
  }),
]