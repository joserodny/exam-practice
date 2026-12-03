"use client"

import Link from "next/link"
import {
  Bar,
  BarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts"
import { getLesson, listModules } from "@/content/registry"
import { continueTarget } from "@/lib/progress"
import { useStudyDesk } from "@/lib/use-study-desk"
import type { ModuleId } from "@/lib/types"
import { buttonVariants } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"

function moduleStart(
  modules: { id: ModuleId; lessons: { id: string; order: number }[] }[],
  moduleId: ModuleId,
) {
  const mod = modules.find((item) => item.id === moduleId)
  const first = mod?.lessons.slice().sort((a, b) => a.order - b.order)[0]
  if (!first) return `/practice/${moduleId}`
  return `/learn/${moduleId}/${first.id}`
}

const shortName: Record<ModuleId, string> = {
  "basic-abstract": "Abstract",
  reading: "Reading",
  grammar: "Grammar",
  "advanced-abstract": "Figures",
  management: "Supervision",
  numerical: "Numerical",
  analytical: "Analytical",
  "general-info": "Gen. info",
}

export function Dashboard() {
  const { desk } = useStudyDesk()
  const modules = listModules()

  if (!desk) {
    return <p className="text-sm text-graphite">Opening your desk…</p>
  }

  const target = continueTarget(modules, desk.completed, desk.lastLesson)
  const lesson = target ? getLesson(target.moduleId, target.lessonId) : null
  const resume =
    target &&
    desk.lastLesson?.lessonId === target.lessonId &&
    !desk.completed.includes(target.lessonId)
  const progress = desk.progress
  const titleFor = (id: ModuleId | null) =>
    modules.find((mod) => mod.id === id)?.title ?? "—"
  const chart = progress.perModule.map((row) => ({
    name: shortName[row.moduleId],
    accuracy: row.accuracy,
  }))

  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-8">
      <header className="desk-sheet flex flex-col gap-4 border-t-2 border-t-brass p-6">
        <p className="text-xs tracking-wide text-brass">Personal study desk</p>
        <h1 className="font-serif text-3xl leading-9 text-ink">
          {lesson ? lesson.title : "Start with a lesson"}
        </h1>
        {target && lesson ? (
          <div className="flex flex-col items-start gap-2">
            <Link
              href={`/learn/${target.moduleId}/${target.lessonId}`}
              className={buttonVariants({
                size: "lg",
                className: "h-10 px-4",
              })}
            >
              Continue learning
            </Link>
            <p className="text-sm text-graphite">
              {resume ? "Resume" : "Next"} · {titleFor(target.moduleId)}
            </p>
          </div>
        ) : (
          <p className="text-sm text-graphite">No lesson is on the desk yet.</p>
        )}
        <dl className="grid grid-cols-3 gap-4 border-t border-line pt-4">
          <div>
            <dt className="text-xs text-graphite">Lessons</dt>
            <dd className="font-serif text-2xl text-ink">
              {progress.lessonsDone}
              <span className="text-base text-graphite">
                /{progress.lessonsTotal}
              </span>
            </dd>
          </div>
          <div>
            <dt className="text-xs text-graphite">Answered</dt>
            <dd className="font-serif text-2xl text-ink">
              {progress.questionsAnswered}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-graphite">Streak</dt>
            <dd className="font-serif text-2xl text-ink">
              {progress.streak}
              <span className="text-base text-graphite"> d</span>
            </dd>
          </div>
        </dl>
      </header>

      <Card className="desk-sheet rounded-sm shadow-none ring-0">
        <CardHeader>
          <CardTitle className="text-base font-medium text-ink">
            Accuracy by module
          </CardTitle>
          <p className="text-sm text-graphite">{progress.accuracy}% overall</p>
        </CardHeader>
        <CardContent className="h-44">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chart} margin={{ top: 8, right: 4, left: 0, bottom: 0 }}>
              <XAxis
                dataKey="name"
                tick={{ fill: "var(--graphite)", fontSize: 12 }}
                axisLine={{ stroke: "var(--line)" }}
                tickLine={false}
              />
              <YAxis
                domain={[0, 100]}
                ticks={[0, 50, 100]}
                width={32}
                tick={{ fill: "var(--graphite)", fontSize: 12 }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                cursor={{ fill: "var(--line)" }}
                contentStyle={{
                  background: "var(--card)",
                  border: "1px solid var(--line)",
                  borderRadius: 4,
                  color: "var(--ink)",
                  fontSize: 12,
                }}
              />
              <Bar dataKey="accuracy" fill="var(--brass)" maxBarSize={24} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <p className="text-sm leading-6 text-ink">
        {progress.strongestSubject &&
        progress.weakestSubject &&
        progress.strongestSubject !== progress.weakestSubject
          ? `Strongest subject: ${titleFor(progress.strongestSubject)}. Weakest subject: ${titleFor(progress.weakestSubject)}.`
          : progress.strongestSubject
            ? `Only ${titleFor(progress.strongestSubject)} has answers so far.`
            : "Answer a few items before this desk can compare subjects."}
      </p>

      <section className="flex flex-col gap-4">
        <h2 className="text-sm font-medium text-ink">Modules</h2>
        <ul className="flex flex-col gap-4">
          {progress.perModule.map((row) => {
            const percent =
              row.lessonsTotal === 0
                ? 0
                : Math.round((row.lessonsDone / row.lessonsTotal) * 100)
            return (
              <li
                key={row.moduleId}
                className="desk-sheet flex flex-col gap-2 p-4"
              >
                <div className="flex items-baseline justify-between gap-4">
                  <Link
                    href={moduleStart(modules, row.moduleId)}
                    className="font-serif text-base text-ink"
                  >
                    {row.title}
                  </Link>
                  <span className="text-xs text-graphite">
                    {row.lessonsDone}/{row.lessonsTotal} lessons · {row.accuracy}%
                  </span>
                </div>
                <Progress value={percent} aria-label={`${row.title} progress`} />
              </li>
            )
          })}
        </ul>
      </section>

      <section className="flex flex-col gap-2">
        <h2 className="text-sm font-medium text-ink">Recent sittings</h2>
        {progress.recentResults.length === 0 ? (
          <p className="text-sm text-graphite">No exam sittings yet.</p>
        ) : (
          <ul className="flex flex-col gap-2">
            {progress.recentResults.map((result) => (
              <li key={result.id} className="text-sm text-graphite">
                {result.score}/{result.total}
                {result.moduleId ? ` · ${titleFor(result.moduleId)}` : ""} ·{" "}
                {result.at.slice(0, 10)}
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  )
}
