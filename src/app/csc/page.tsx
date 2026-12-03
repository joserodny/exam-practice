import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { buttonVariants } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"

type PracticeRow = {
  label: string
  href: string
}

type HubCard = {
  title: string
  badge?: string
  intro: string
  rows: PracticeRow[]
  chips?: PracticeRow[]
  footerHref?: string
}

const cards: HubCard[] = [
  {
    title: "Verbal Ability",
    intro:
      "Grammar, vocabulary, paragraph flow, and reading — personal practice aligned with CSC verbal scope, not official examination items.",
    rows: [
      {
        label: "Grammar and Correct Usage",
        href: "/practice/grammar?topic=Sentence correction",
      },
      {
        label: "Vocabulary",
        href: "/practice/grammar?topic=Vocabulary",
      },
      {
        label: "Paragraph Organization",
        href: "/practice/grammar?topic=Paragraph organization",
      },
      {
        label: "Reading Comprehension",
        href: "/practice/reading?topic=Main idea",
      },
    ],
  },
  {
    title: "Numerical Ability",
    intro:
      "Operations, word problems, and number series. Every item is original drill material you can verify on paper.",
    rows: [
      {
        label: "Basic Operations",
        href: "/practice/numerical?topic=Basic Operations",
      },
      {
        label: "Worded Problems",
        href: "/practice/numerical?topic=Worded Problems",
      },
      {
        label: "Number Series and Sequence",
        href: "/practice/numerical?topic=Number Series and Sequence",
      },
    ],
    footerHref: "/practice/numerical",
  },
  {
    title: "Analytical Ability",
    badge: "Professional only",
    intro:
      "Analogies through tables — professional-level practice. Symbolic sets also live in abstract reasoning modules.",
    rows: [
      {
        label: "Word Analogy",
        href: "/practice/analytical?topic=Word Analogy",
      },
      {
        label: "Identifying Assumptions and Conclusions",
        href: "/practice/analytical?topic=Identifying Assumptions and Conclusions",
      },
      {
        label: "Logic",
        href: "/practice/analytical?topic=Logic",
      },
      {
        label: "Symbolic Logic and Abstract Reasoning",
        href: "/practice/basic-abstract",
      },
      {
        label: "Data Interpretation",
        href: "/practice/analytical?topic=Data Interpretation",
      },
    ],
    footerHref: "/practice/analytical",
  },
  {
    title: "General Information",
    intro:
      "Constitution, ethics code, peace and human rights, and environmental protection — study summaries for memory, not legal advice.",
    rows: [
      {
        label: "General Information practice test",
        href: "/practice/general-info",
      },
    ],
    chips: [
      {
        label: "Philippine Constitution",
        href: "/practice/general-info?topic=Philippine Constitution",
      },
      {
        label: "R.A. 6713: Code of Conduct and Ethical Standards",
        href: "/practice/general-info?topic=R.A. 6713: Code of Conduct and Ethical Standards",
      },
      {
        label: "Peace and Human Rights",
        href: "/practice/general-info?topic=Peace and Human Rights",
      },
      {
        label: "Environment Management and Protection",
        href: "/practice/general-info?topic=Environment Management and Protection",
      },
    ],
  },
]

export default function PhilippineCscHubPage() {
  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-8">
      <header className="flex flex-col gap-2">
        <p className="text-sm text-graphite">Philippine Civil Service Examination</p>
        <h1 className="w-fit border-b-2 border-brass pb-1 font-serif text-2xl font-medium text-ink">
          Practice hub
        </h1>
        <p className="max-w-xl text-sm leading-6 text-graphite">
          Personal study for Professional and Sub-Professional style scopes. These are
          original practice items, never official Civil Service Commission examination
          questions.
        </p>
      </header>

      <div className="grid gap-6 sm:grid-cols-2">
        {cards.map((card) => (
          <Card key={card.title} className="rounded-sm shadow-none ring-line">
            <CardHeader className="gap-2 pb-2">
              <div className="flex flex-wrap items-center gap-2">
                <CardTitle className="text-base font-medium text-ink">
                  {card.title}
                </CardTitle>
                {card.badge ? (
                  <Badge
                    variant="outline"
                    className="border-line text-graphite font-normal"
                  >
                    {card.badge}
                  </Badge>
                ) : null}
              </div>
              <p className="text-sm leading-6 text-graphite">{card.intro}</p>
            </CardHeader>
            <CardContent className="flex flex-col gap-3">
              <ul className="flex flex-col gap-2">
                {card.rows.map((row) => (
                  <li key={row.label}>
                    <Link
                      href={row.href}
                      className="text-sm text-ink underline-offset-4 hover:underline"
                    >
                      {row.label}
                    </Link>
                  </li>
                ))}
              </ul>
              {card.chips && card.chips.length > 0 ? (
                <ul className="flex flex-wrap gap-2 pt-2">
                  {card.chips.map((chip) => (
                    <li key={chip.label}>
                      <Link
                        href={chip.href}
                        className={cn(
                          buttonVariants({ variant: "outline", size: "sm" }),
                          "h-7 border-line text-graphite font-normal",
                        )}
                      >
                        {chip.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : null}
              {card.footerHref ? (
                <Link
                  href={card.footerHref}
                  className={cn(
                    buttonVariants({ variant: "default", size: "sm" }),
                    "mt-2 w-fit bg-brass text-paper hover:bg-brass/90",
                  )}
                >
                  Full module practice
                </Link>
              ) : null}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}