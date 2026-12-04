"use client"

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
import { Button } from "@astryxdesign/core/Button"
import { Card } from "@astryxdesign/core/Card"
import { Heading } from "@astryxdesign/core/Heading"
import { Link } from "@astryxdesign/core/Link"
import { ProgressBar } from "@astryxdesign/core/ProgressBar"
import { Text } from "@astryxdesign/core/Text"
import { VStack } from "@astryxdesign/core/VStack"
import { HStack } from "@astryxdesign/core/HStack"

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
    return (
      <Text as="p" type="supporting" color="secondary">
        Opening your desk…
      </Text>
    )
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
    <VStack gap={8} align="stretch" className="mx-auto max-w-3xl">
      <header className="desk-sheet flex flex-col gap-4 border-t-2 border-t-accent p-6">
        <Text type="label" color="accent" display="block">
          Personal study desk
        </Text>
        <Heading level={1}>{lesson ? lesson.title : "Start with a lesson"}</Heading>
        {target && lesson ? (
          <VStack gap={2} align="start">
            <Button
              label="Continue learning"
              variant="primary"
              size="lg"
              href={`/learn/${target.moduleId}/${target.lessonId}`}
            />
            <Text as="p" type="supporting" color="secondary">
              {resume ? "Resume" : "Next"} · {titleFor(target.moduleId)}
            </Text>
          </VStack>
        ) : (
          <Text as="p" type="supporting" color="secondary">
            No lesson is on the desk yet.
          </Text>
        )}
        <dl className="grid grid-cols-3 gap-4 border-t border-border pt-4">
          <div>
            <Text as="span" type="supporting" color="secondary" display="block">
              Lessons
            </Text>
            <dd className="text-2xl font-semibold text-primary">
              {progress.lessonsDone}
              <span className="text-base font-normal text-secondary">
                /{progress.lessonsTotal}
              </span>
            </dd>
          </div>
          <div>
            <Text as="span" type="supporting" color="secondary" display="block">
              Answered
            </Text>
            <dd className="text-2xl font-semibold text-primary">
              {progress.questionsAnswered}
            </dd>
          </div>
          <div>
            <Text as="span" type="supporting" color="secondary" display="block">
              Streak
            </Text>
            <dd className="text-2xl font-semibold text-primary">
              {progress.streak}
              <span className="text-base font-normal text-secondary"> d</span>
            </dd>
          </div>
        </dl>
      </header>

      <Card padding={4}>
        <VStack gap={2} align="stretch">
          <Heading level={2}>Accuracy by module</Heading>
          <Text as="p" type="supporting" color="secondary">
            {progress.accuracy}% overall
          </Text>
        </VStack>
        <div className="mt-4 h-44">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chart} margin={{ top: 8, right: 4, left: 0, bottom: 0 }}>
              <XAxis
                dataKey="name"
                tick={{ fill: "var(--color-text-secondary)", fontSize: 12 }}
                axisLine={{ stroke: "var(--color-border)" }}
                tickLine={false}
              />
              <YAxis
                domain={[0, 100]}
                ticks={[0, 50, 100]}
                width={32}
                tick={{ fill: "var(--color-text-secondary)", fontSize: 12 }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                cursor={{ fill: "var(--color-background-muted)" }}
                contentStyle={{
                  background: "var(--color-background-card)",
                  border: "1px solid var(--color-border)",
                  borderRadius: "var(--radius-inner)",
                  color: "var(--color-text-primary)",
                  fontSize: 12,
                }}
              />
              <Bar
                dataKey="accuracy"
                fill="var(--color-data-categorical-blue)"
                maxBarSize={24}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>

      <Text as="p" display="block">
        {progress.strongestSubject &&
        progress.weakestSubject &&
        progress.strongestSubject !== progress.weakestSubject
          ? `Strongest subject: ${titleFor(progress.strongestSubject)}. Weakest subject: ${titleFor(progress.weakestSubject)}.`
          : progress.strongestSubject
            ? `Only ${titleFor(progress.strongestSubject)} has answers so far.`
            : "Answer a few items before this desk can compare subjects."}
      </Text>

      <section>
        <Heading level={2}>Modules</Heading>
        <ul className="mt-4 flex flex-col gap-4">
          {progress.perModule.map((row) => {
            const percent =
              row.lessonsTotal === 0
                ? 0
                : Math.round((row.lessonsDone / row.lessonsTotal) * 100)
            return (
              <li key={row.moduleId} className="desk-sheet flex flex-col gap-2 p-4">
                <HStack justify="between" align="end" gap={4}>
                  <Link href={moduleStart(modules, row.moduleId)} weight="semibold">
                    {row.title}
                  </Link>
                  <Text type="supporting" color="secondary">
                    {row.lessonsDone}/{row.lessonsTotal} lessons · {row.accuracy}%
                  </Text>
                </HStack>
                <ProgressBar
                  label={`${row.title} progress`}
                  value={percent}
                  isLabelHidden
                />
              </li>
            )
          })}
        </ul>
      </section>

      <section>
        <Heading level={2}>Recent sittings</Heading>
        {progress.recentResults.length === 0 ? (
          <Text as="p" type="supporting" color="secondary" display="block" className="mt-2">
            No exam sittings yet.
          </Text>
        ) : (
          <ul className="mt-2 flex flex-col gap-2">
            {progress.recentResults.map((result) => (
              <li key={result.id}>
                <Text type="supporting" color="secondary">
                  {result.score}/{result.total}
                  {result.moduleId ? ` · ${titleFor(result.moduleId)}` : ""} ·{" "}
                  {result.at.slice(0, 10)}
                </Text>
              </li>
            ))}
          </ul>
        )}
      </section>
    </VStack>
  )
}