import { Suspense } from "react"
import { notFound } from "next/navigation"
import { LessonView } from "@/components/shell/lesson-view"
import { getLesson, getModule, listModules } from "@/content/registry"

export function generateStaticParams() {
  return listModules().flatMap((mod) =>
    mod.lessons.map((lesson) => ({
      moduleId: mod.id,
      lessonId: lesson.id,
    })),
  )
}

export default function LearnPage({
  params,
}: {
  params: Promise<{ moduleId: string; lessonId: string }>
}) {
  return (
    <Suspense
      fallback={<p className="text-sm text-graphite">Opening the lesson…</p>}
    >
      <LessonRoute params={params} />
    </Suspense>
  )
}

async function LessonRoute({
  params,
}: {
  params: Promise<{ moduleId: string; lessonId: string }>
}) {
  const { moduleId, lessonId } = await params
  const lesson = getLesson(moduleId, lessonId)
  const module = getModule(moduleId)
  if (!lesson || !module) notFound()
  return <LessonView lesson={lesson} moduleTitle={module.title} />
}
