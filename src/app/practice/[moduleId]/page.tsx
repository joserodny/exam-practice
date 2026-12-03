import { Suspense } from "react"
import { notFound } from "next/navigation"
import { PracticeDesk } from "@/components/exam/practice-desk"
import { getModule, listModules } from "@/content/registry"

export function generateStaticParams() {
  return listModules().map((mod) => ({ moduleId: mod.id }))
}

export default function PracticePage({
  params,
  searchParams,
}: {
  params: Promise<{ moduleId: string }>
  searchParams: Promise<{ topic?: string }>
}) {
  return (
    <Suspense fallback={<p className="text-sm text-graphite">Opening practice…</p>}>
      <PracticeRoute params={params} searchParams={searchParams} />
    </Suspense>
  )
}

async function PracticeRoute({
  params,
  searchParams,
}: {
  params: Promise<{ moduleId: string }>
  searchParams: Promise<{ topic?: string }>
}) {
  const { moduleId } = await params
  const { topic } = await searchParams
  const module = getModule(moduleId)
  if (!module) notFound()
  const topicFilter =
    typeof topic === "string" && topic.trim().length > 0 ? topic.trim() : null
  return <PracticeDesk module={module} topicFilter={topicFilter} />
}
