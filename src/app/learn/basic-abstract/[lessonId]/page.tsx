import { Suspense } from "react"
import { notFound } from "next/navigation"
import { ReasoningLesson } from "@/components/reasoning/reasoning-lesson"
import { basicAbstract } from "@/content/basic-abstract"
import { getLesson } from "@/content/registry"

export function generateStaticParams() {
  return basicAbstract.lessons.map((lesson) => ({ lessonId: lesson.id }))
}

export default function Page({
  params,
}: {
  params: Promise<{ lessonId: string }>
}) {
  return (
    <Suspense
      fallback={<p className="text-sm text-graphite">Opening the lesson…</p>}
    >
      <LessonBody params={params} />
    </Suspense>
  )
}

async function LessonBody({
  params,
}: {
  params: Promise<{ lessonId: string }>
}) {
  const { lessonId } = await params
  const lesson = getLesson("basic-abstract", lessonId)
  if (!lesson) notFound()
  return (
    <ReasoningLesson
      lesson={lesson}
      moduleTitle={basicAbstract.title}
      questions={basicAbstract.questions}
    />
  )
}
