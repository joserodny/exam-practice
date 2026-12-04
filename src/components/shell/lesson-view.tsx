"use client"

import { useEffect } from "react"
import { Button } from "@astryxdesign/core/Button"
import { Heading } from "@astryxdesign/core/Heading"
import { Link } from "@astryxdesign/core/Link"
import { Text } from "@astryxdesign/core/Text"
import { VStack } from "@astryxdesign/core/VStack"
import { useStudyDesk } from "@/lib/use-study-desk"
import type { Lesson } from "@/lib/types"

export function LessonView({
  lesson,
  moduleTitle,
}: {
  lesson: Lesson
  moduleTitle: string
}) {
  const { desk, reload, store } = useStudyDesk()
  const done = desk?.completed.includes(lesson.id) ?? false

  useEffect(() => {
    store.setLastLesson({ moduleId: lesson.moduleId, lessonId: lesson.id })
  }, [lesson.id, lesson.moduleId, store])

  function markComplete() {
    store.markLessonComplete(lesson.id)
    store.setLastLesson({ moduleId: lesson.moduleId, lessonId: lesson.id })
    store.touchStreak()
    reload()
  }

  return (
    <article className="mx-auto max-w-2xl">
      <VStack gap={8} align="stretch">
        <header>
          <VStack gap={2} align="stretch">
            <Text type="supporting" color="secondary" display="block">
              {moduleTitle}
            </Text>
            <Heading level={1} className="w-fit border-b-2 border-accent pb-1">
              {lesson.title}
            </Heading>
            <Text type="supporting" color="secondary" display="block">
              {lesson.topic}
            </Text>
          </VStack>
        </header>

        <section>
          <Heading level={2}>Objectives</Heading>
          <ul className="mt-2 flex list-disc flex-col gap-2 pl-4">
            {lesson.objectives.map((item) => (
              <li key={item}>
                <Text as="span">{item}</Text>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <Heading level={2}>Explanation</Heading>
          <Text as="p" display="block" className="mt-2">
            {lesson.explanation}
          </Text>
        </section>

        <section>
          <Heading level={2}>Rules</Heading>
          <ul className="mt-2 flex list-disc flex-col gap-2 pl-4">
            {lesson.rules.map((rule) => (
              <li key={rule}>
                <Text as="span">{rule}</Text>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <Heading level={2}>Examples</Heading>
          <VStack gap={4} align="stretch" className="mt-2">
            {lesson.examples.map((example) => (
              <div key={example.prompt}>
                <Text as="p" display="block">
                  {example.prompt}
                </Text>
                <ol className="mt-2 flex list-decimal flex-col gap-2 pl-4">
                  {example.steps.map((step) => (
                    <li key={step}>
                      <Text as="span" color="secondary">
                        {step}
                      </Text>
                    </li>
                  ))}
                </ol>
                <Text as="p" display="block" className="mt-2">
                  Answer: {example.answer}
                </Text>
              </div>
            ))}
          </VStack>
        </section>

        <section>
          <Heading level={2}>Common mistakes</Heading>
          <ul className="mt-2 flex list-disc flex-col gap-2 pl-4">
            {lesson.mistakes.map((mistake) => (
              <li key={mistake}>
                <Text as="span">{mistake}</Text>
              </li>
            ))}
          </ul>
        </section>

        <VStack gap={4} align="start">
          {done ? (
            <Button
              label="Practice this topic"
              variant="primary"
              size="lg"
              href={`/practice/${lesson.moduleId}`}
            />
          ) : (
            <Button label="Mark complete" variant="primary" size="lg" onClick={markComplete} />
          )}
          {done ? (
            <Text type="supporting" color="secondary" display="block">
              Marked complete on this desk.
            </Text>
          ) : (
            <Link href={`/practice/${lesson.moduleId}`} color="secondary" type="supporting">
              Practice without marking complete
            </Link>
          )}
        </VStack>
      </VStack>
    </article>
  )
}