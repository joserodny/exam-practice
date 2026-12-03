export type ModuleId =
  | "basic-abstract"
  | "reading"
  | "grammar"
  | "advanced-abstract"
  | "management"
  | "numerical"
  | "analytical"
  | "general-info"

export type Difficulty = "beginner" | "intermediate" | "advanced"

export type QuestionKind =
  | "mcq"
  | "true-false"
  | "sequence"
  | "visual"
  | "passage"
  | "scenario"

export type LessonExample = {
  prompt: string
  steps: string[]
  answer: string
}

export type Lesson = {
  id: string
  moduleId: ModuleId
  topic: string
  title: string
  objectives: string[]
  explanation: string
  rules: string[]
  examples: LessonExample[]
  mistakes: string[]
  practiceIds: string[]
  order: number
}

export type Choice = {
  id: string
  text: string
}

export type VisualGeometry = "box" | "sphere" | "cone" | "cylinder" | "torus"

export type VisualShape = {
  geometry: VisualGeometry
  colorToken: string
  position: [number, number, number]
  rotation: [number, number, number]
  reflection: boolean
}

export type VisualDescriptor = {
  mode: "svg" | "three"
  shapes: VisualShape[]
}

export type Question = {
  id: string
  moduleId: ModuleId
  topic: string
  difficulty: Difficulty
  kind: QuestionKind
  prompt: string
  choices: Choice[]
  correctChoiceId: string
  explanation: string
  hint: string
  passageId?: string
  visual?: VisualDescriptor
}

export type Passage = {
  id: string
  moduleId: ModuleId
  title: string
  body: string
}

export type ScenarioScoreAxes = {
  professionalism: number
  fairness: number
  accountability: number
  communication: number
  policy: number
  leadership: number
}

export type AttemptMode = "learn" | "practice" | "exam"

export type Attempt = {
  id: string
  questionId: string
  moduleId: ModuleId
  choiceId: string
  correct: boolean
  at: string
  mode: AttemptMode
}

export type ExamResult = {
  id: string
  at: string
  score: number
  total: number
  moduleId?: ModuleId
  axes?: ScenarioScoreAxes
}

export type LessonRef = {
  moduleId: ModuleId
  lessonId: string
}

export type StreakState = {
  count: number
  lastStudyDate: string | null
}

export type PlannerOverride = {
  date: string
  moduleId?: ModuleId
  note?: string
}

export type Module = {
  id: ModuleId
  title: string
  blurb: string
  topics: string[]
  lessons: Lesson[]
  questions: Question[]
  passages: Passage[]
}

export type ModuleProgress = {
  moduleId: ModuleId
  title: string
  lessonsDone: number
  lessonsTotal: number
  questionsAnswered: number
  accuracy: number
}

export type ProgressSnapshot = {
  lessonsDone: number
  lessonsTotal: number
  topicsLeft: number
  questionsAnswered: number
  accuracy: number
  streak: number
  strongestSubject: ModuleId | null
  weakestSubject: ModuleId | null
  recentResults: ExamResult[]
  recommendedLesson: LessonRef | null
  perModule: ModuleProgress[]
}
