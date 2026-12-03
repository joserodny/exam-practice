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
    moduleId: "analytical",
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

export const analyticalQuestions: Question[] = [
  mcq({
    id: "analytical-q01",
    topic: "Word Analogy",
    difficulty: "beginner",
    prompt: "Pen : Write :: Knife : ___",
    choices: ["Cut", "Kitchen", "Steel", "Sharp"],
    correct: "a",
    hint: "The first tool is used to perform the second action.",
    explanation: "A pen is for writing; a knife is for cutting.",
  }),
  mcq({
    id: "analytical-q02",
    topic: "Word Analogy",
    difficulty: "beginner",
    prompt: "Author : Book :: Composer : ___",
    choices: ["Piano", "Symphony", "Concert", "Audience"],
    correct: "b",
    hint: "Creator is to finished work.",
    explanation: "An author produces a book; a composer produces a symphony.",
  }),
  mcq({
    id: "analytical-q03",
    topic: "Word Analogy",
    difficulty: "intermediate",
    prompt: "Odometer : Distance :: Thermometer : ___",
    choices: ["Speed", "Temperature", "Pressure", "Time"],
    correct: "b",
    hint: "Instrument measures a quantity.",
    explanation: "An odometer measures distance; a thermometer measures temperature.",
  }),
  mcq({
    id: "analytical-q04",
    topic: "Word Analogy",
    difficulty: "intermediate",
    prompt: "Carpenter : Wood :: Mason : ___",
    choices: ["Brick", "Blueprint", "House", "Cement"],
    correct: "a",
    hint: "Worker is to primary material handled.",
    explanation: "A carpenter works with wood; a mason works with brick or stone.",
  }),
  mcq({
    id: "analytical-q05",
    topic: "Word Analogy",
    difficulty: "advanced",
    prompt: "Petition : Signatures :: Election : ___",
    choices: ["Campaign", "Votes", "Ballot box", "Registration"],
    correct: "b",
    hint: "Process is to what must be collected for it to count.",
    explanation: "A petition needs signatures; an election needs votes.",
  }),
  mcq({
    id: "analytical-q06",
    topic: "Identifying Assumptions and Conclusions",
    difficulty: "beginner",
    prompt:
      "Statement: \"We should switch to paperless routing because it will cut courier costs by half.\" Which is the conclusion?",
    choices: [
      "Courier costs are high now.",
      "Paperless routing will cut courier costs by half.",
      "We should switch to paperless routing.",
      "Staff dislike couriers.",
    ],
    correct: "c",
    hint: "The conclusion is what the author urges you to accept.",
    explanation: "The recommendation to switch is the conclusion; the cost claim is evidence.",
  }),
  mcq({
    id: "analytical-q07",
    topic: "Identifying Assumptions and Conclusions",
    difficulty: "intermediate",
    prompt:
      "\"Training every new hire online will raise quality scores.\" Which assumption is required?",
    choices: [
      "Quality scores are measured.",
      "Online training can be completed.",
      "Online training improves performance enough to raise scores.",
      "New hires dislike classroom training.",
    ],
    correct: "c",
    hint: "What must be true for the evidence to support the claim?",
    explanation: "The argument needs online training to actually improve performance tied to the scores.",
  }),
  mcq({
    id: "analytical-q08",
    topic: "Identifying Assumptions and Conclusions",
    difficulty: "intermediate",
    prompt:
      "\"Because the lobby queue was shorter after the kiosk opened, the kiosk caused the drop.\" Which is a hidden assumption?",
    choices: [
      "People use the kiosk.",
      "The queue length was measured.",
      "Nothing else major changed visitor flow at the same time.",
      "The kiosk is near the lobby.",
    ],
    correct: "c",
    hint: "Could another factor explain the shorter queue?",
    explanation: "Causal claims need no equally strong alternate cause during the same period.",
  }),
  mcq({
    id: "analytical-q09",
    topic: "Identifying Assumptions and Conclusions",
    difficulty: "advanced",
    prompt:
      "\"If supervisors model punctuality, tardiness will fall.\" Which conclusion is best supported?",
    choices: [
      "Tardiness will fall if supervisors model punctuality.",
      "Supervisors are always punctual.",
      "Tardiness is caused only by supervisors.",
      "Modeling punctuality is impossible.",
    ],
    correct: "a",
    hint: "The if-clause states a sufficient condition in the argument.",
    explanation: "The author links modeling punctuality to reduced tardiness; choice A restates that conditional claim.",
  }),
  mcq({
    id: "analytical-q10",
    topic: "Identifying Assumptions and Conclusions",
    difficulty: "advanced",
    prompt:
      "\"The report shows errors fell after the checklist; therefore the checklist is unnecessary now.\" Which flaw appears?",
    choices: [
      "Confusing correlation with proof the checklist caused the drop",
      "Assuming errors cannot rise again",
      "Concluding removal is warranted despite using the checklist during the improvement",
      "All of the above",
    ],
    correct: "d",
    hint: "Did the argument ignore that the checklist was in use while errors fell?",
    explanation: "The speaker infers causation and then argues to drop the tool that was present during improvement—multiple flaws stack.",
  }),
  mcq({
    id: "analytical-q11",
    topic: "Logic",
    difficulty: "beginner",
    prompt: "All nurses wear IDs. Ana is a nurse. Which follows?",
    choices: ["Ana wears an ID", "Ana does not wear an ID", "Some nurses lack IDs", "IDs are optional"],
    correct: "a",
    hint: "Apply the universal premise to the named individual.",
    explanation: "From All N are P and Ana is N, Ana has property P.",
  }),
  mcq({
    id: "analytical-q12",
    topic: "Logic",
    difficulty: "intermediate",
    prompt: "No late files are approved. This file is approved. What follows?",
    choices: ["This file is late", "This file is not late", "Some late files are approved", "Approval is impossible"],
    correct: "b",
    hint: "Use the contrapositive of No A are B.",
    explanation: "Approved items cannot be late; this approved file is not late.",
  }),
  mcq({
    id: "analytical-q13",
    topic: "Logic",
    difficulty: "intermediate",
    prompt: "Some interns attend forum. All forum attendees get badges. Which must be true?",
    choices: [
      "Some interns get badges",
      "All interns get badges",
      "No intern gets a badge",
      "Badges are optional",
    ],
    correct: "a",
    hint: "Overlap of interns with forum attendees inherits badge rule.",
    explanation: "At least one intern attends forum, and every forum attendee gets a badge.",
  }),
  mcq({
    id: "analytical-q14",
    topic: "Logic",
    difficulty: "advanced",
    prompt:
      "Premise 1: All supervisors complete ethics training. Premise 2: Leo completed ethics training. Can we conclude Leo is a supervisor?",
    choices: ["Yes, always", "No, training may be required of others too", "Yes, if Leo is staff", "No, ethics training does not exist"],
    correct: "b",
    hint: "Affirming the consequent is invalid.",
    explanation: "Training may be mandatory for many roles; completing it does not prove the supervisor classification.",
  }),
  mcq({
    id: "analytical-q15",
    topic: "Logic",
    difficulty: "advanced",
    prompt: "If the alarm sounds, the door is open. The alarm did not sound. What follows about the door?",
    choices: [
      "The door is closed",
      "The door is open",
      "The door might still be open",
      "The alarm is broken",
    ],
    correct: "c",
    hint: "Denying the antecedent tells you little about the consequent.",
    explanation: "P → Q and not P does not force not Q; the door may still be open without the alarm.",
  }),
  mcq({
    id: "analytical-q16",
    topic: "Symbolic Logic and Abstract Reasoning",
    difficulty: "beginner",
    prompt: "If △ means add 2 and ○ means multiply by 2, what is ○(△5)?",
    choices: ["7", "12", "14", "16"],
    correct: "c",
    hint: "Apply the inner symbol first.",
    explanation: "△5 = 7; ○7 = 14.",
  }),
  mcq({
    id: "analytical-q17",
    topic: "Symbolic Logic and Abstract Reasoning",
    difficulty: "intermediate",
    prompt: "Series: ■ ● ■ ● ■ ___. What comes next?",
    choices: ["■", "●", "▲", "◆"],
    correct: "b",
    hint: "Alternating symbols.",
    explanation: "The pattern alternates filled square and circle; after ■ comes ●.",
  }),
  mcq({
    id: "analytical-q18",
    topic: "Symbolic Logic and Abstract Reasoning",
    difficulty: "intermediate",
    prompt: "Rule: A → B. Which is logically equivalent?",
    choices: ["B → A", "¬B → ¬A", "¬A → B", "A ↔ ¬B"],
    correct: "b",
    hint: "Contrapositive swaps and negates.",
    explanation: "The contrapositive ¬B → ¬A is equivalent to A → B.",
  }),
  mcq({
    id: "analytical-q19",
    topic: "Symbolic Logic and Abstract Reasoning",
    difficulty: "advanced",
    prompt: "A shape rotates 90° clockwise each step. After step 4 it points down. Where did step 1 point?",
    choices: ["Left", "Right", "Up", "Down"],
    correct: "a",
    hint: "Step 4 matches step 0; step 1 is one quarter turn from the start.",
    explanation: "Step 4 equals the starting direction (down). One 90° clockwise turn from down points left.",
  }),
  mcq({
    id: "analytical-q20",
    topic: "Symbolic Logic and Abstract Reasoning",
    difficulty: "advanced",
    prompt: "If *x means double x and #x means add 3, what is #(*4)?",
    choices: ["7", "9", "11", "14"],
    correct: "c",
    hint: "Inner operation first.",
    explanation: "*4 = 8; #8 = 11.",
  }),
  mcq({
    id: "analytical-q21",
    topic: "Data Interpretation",
    difficulty: "beginner",
    prompt:
      "Applications received: January 40, February 55. What is the increase from January to February?",
    choices: ["10", "12", "15", "20"],
    correct: "c",
    hint: "Subtract the earlier month from the later.",
    explanation: "55 − 40 = 15 more applications.",
  }),
  mcq({
    id: "analytical-q22",
    topic: "Data Interpretation",
    difficulty: "intermediate",
    prompt:
      "Table — Training hours: Team A 80, Team B 70, Team C 100. What share of the total hours did Team C complete?",
    choices: ["30%", "36%", "40%", "45%"],
    correct: "c",
    hint: "Sum all teams, then divide Team C by the sum.",
    explanation: "80 + 70 + 100 = 250; 100 ÷ 250 = 0.40 = 40%.",
  }),
  mcq({
    id: "analytical-q23",
    topic: "Data Interpretation",
    difficulty: "intermediate",
    prompt:
      "Office supplies spent (₱ thousands): Q1 12, Q2 15, Q3 9. What is the average per quarter?",
    choices: ["₱10,000", "₱11,000", "₱12,000", "₱13,000"],
    correct: "c",
    hint: "Add the three quarters and divide by 3.",
    explanation: "(12 + 15 + 9) ÷ 3 = 36 ÷ 3 = 12 thousand pesos.",
  }),
  mcq({
    id: "analytical-q24",
    topic: "Data Interpretation",
    difficulty: "advanced",
    prompt:
      "Visitors: Week 1 — 200, Week 2 — 250. By what percent did Week 2 rise over Week 1?",
    choices: ["20%", "22%", "25%", "30%"],
    correct: "c",
    hint: "Percent change = increase ÷ original.",
    explanation: "Increase 50; 50 ÷ 200 = 0.25 = 25%.",
  }),
  mcq({
    id: "analytical-q25",
    topic: "Data Interpretation",
    difficulty: "advanced",
    prompt:
      "Table — Tickets closed: Mon 18, Tue 24, Wed 15, Thu 21. On which day were the fewest tickets closed?",
    choices: ["Monday", "Tuesday", "Wednesday", "Thursday"],
    correct: "c",
    hint: "Compare the four counts directly.",
    explanation: "Wednesday's 15 is the smallest count.",
  }),
]