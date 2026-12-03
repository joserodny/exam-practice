import { Suspense } from "react"
import { notFound } from "next/navigation"
import { ExamDesk } from "@/components/exam/exam-desk"
import { getModule, isModuleId, listModules } from "@/content/registry"

export function generateStaticParams() {
  return listModules().map((mod) => ({ moduleId: mod.id }))
}

export default function ExamModulePage({
  params,
}: {
  params: Promise<{ moduleId: string }>
}) {
  return (
    <Suspense
      fallback={<p className="text-sm text-graphite">Opening sitting…</p>}
    >
      <ExamModuleRoute params={params} />
    </Suspense>
  )
}

async function ExamModuleRoute({
  params,
}: {
  params: Promise<{ moduleId: string }>
}) {
  const { moduleId } = await params
  if (!isModuleId(moduleId)) notFound()
  const module = getModule(moduleId)
  if (!module) notFound()
  return <ExamDesk launch={moduleId} />
}