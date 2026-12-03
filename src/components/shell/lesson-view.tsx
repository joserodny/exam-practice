"use client"

import Link from "next/link"
import { useEffect } from "react"
import { buttonVariants } from "@/components/ui/button"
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
    <article className="mx-auto flex max-w-2xl flex-col gap-8">
      <header className="flex flex-col gap-2">
        <p className="text-sm text-graphite">{moduleTitle}</p>
        <h1 className="w-fit border-b-2 border-brass pb-1 font-serif text-2xl leading-8 text-ink">
          {lesson.title}
        </h1>
        <p className="text-sm text-graphite">{lesson.topic}</p>
      </header>

      <section className="flex flex-col gap-2">
        <h2 className="text-sm font-medium">Objectives</h2>
        <ul className="flex list-disc flex-col gap-2 pl-4 text-sm leading-6">
          {lesson.objectives.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="flex flex-col gap-2">
        <h2 className="text-sm font-medium">Explanation</h2>
        <p className="text-sm leading-6">{lesson.explanation}</p>
      </section>

      <section className="flex flex-col gap-2">
        <h2 className="text-sm font-medium">Rules</h2>
        <ul className="flex list-disc flex-col gap-2 pl-4 text-sm leading-6">
          {lesson.rules.map((rule) => (
            <li key={rule}>{rule}</li>
          ))}
        </ul>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-sm font-medium">Examples</h2>
        {lesson.examples.map((example) => (
          <div key={example.prompt} className="flex flex-col gap-2">
            <p className="text-sm leading-6">{example.prompt}</p>
            <ol className="flex list-decimal flex-col gap-2 pl-4 text-sm leading-6 text-graphite">
              {example.steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
            <p className="text-sm">Answer: {example.answer}</p>
          </div>
        ))}
      </section>

      <section className="flex flex-col gap-2">
        <h2 className="text-sm font-medium">Common mistakes</h2>
        <ul className="flex list-disc flex-col gap-2 pl-4 text-sm leading-6">
          {lesson.mistakes.map((mistake) => (
            <li key={mistake}>{mistake}</li>
          ))}
        </ul>
      </section>

      <div className="flex flex-col items-start gap-4">
        {done ? (
          <Link
            href={`/practice/${lesson.moduleId}`}
            className={buttonVariants({ size: "lg", className: "h-10 px-4" })}
          >
            Practice this topic
          </Link>
        ) : (
          <button
            type="button"
            className={buttonVariants({ size: "lg", className: "h-10 px-4" })}
            onClick={markComplete}
          >
            Mark complete
          </button>
        )}
        {done ? (
          <p className="text-sm text-graphite">Marked complete on this desk.</p>
        ) : (
          <Link
            href={`/practice/${lesson.moduleId}`}
            className="text-sm text-graphite"
          >
            Practice without marking complete
          </Link>
        )}
      </div>
    </article>
  )
}
