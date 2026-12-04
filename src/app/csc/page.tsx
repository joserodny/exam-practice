import { Badge } from "@astryxdesign/core/Badge"
import { Button } from "@astryxdesign/core/Button"
import { Card } from "@astryxdesign/core/Card"
import { Heading } from "@astryxdesign/core/Heading"
import { Link } from "@astryxdesign/core/Link"
import { Text } from "@astryxdesign/core/Text"
import { VStack } from "@astryxdesign/core/VStack"
import { HStack } from "@astryxdesign/core/HStack"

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
    <VStack gap={8} align="stretch" className="mx-auto max-w-3xl">
      <header>
        <VStack gap={2} align="stretch">
          <Text type="supporting" color="secondary" display="block">
            Philippine Civil Service Examination
          </Text>
          <Heading level={1} className="w-fit border-b-2 border-accent pb-1">
            Practice hub
          </Heading>
          <Text as="p" type="supporting" color="secondary" display="block" className="max-w-xl">
            Personal study for Professional and Sub-Professional style scopes. These are
            original practice items, never official Civil Service Commission examination
            questions.
          </Text>
        </VStack>
      </header>

      <div className="grid gap-6 sm:grid-cols-2">
        {cards.map((card) => (
          <Card key={card.title} padding={4}>
            <VStack gap={3} align="stretch">
              <HStack gap={2} align="center" className="flex-wrap">
                <Heading level={2}>{card.title}</Heading>
                {card.badge ? (
                  <Badge label={card.badge} variant="neutral" />
                ) : null}
              </HStack>
              <Text as="p" type="supporting" color="secondary" display="block">
                {card.intro}
              </Text>
              <ul className="flex flex-col gap-2">
                {card.rows.map((row) => (
                  <li key={row.label}>
                    <Link href={row.href} hasUnderline>
                      {row.label}
                    </Link>
                  </li>
                ))}
              </ul>
              {card.chips && card.chips.length > 0 ? (
                <ul className="flex flex-wrap gap-2 pt-2">
                  {card.chips.map((chip) => (
                    <li key={chip.label}>
                      <Button
                        label={chip.label}
                        variant="secondary"
                        size="sm"
                        href={chip.href}
                      />
                    </li>
                  ))}
                </ul>
              ) : null}
              {card.footerHref ? (
                <div className="mt-2 w-fit">
                  <Button
                    label="Full module practice"
                    variant="primary"
                    size="sm"
                    href={card.footerHref}
                  />
                </div>
              ) : null}
            </VStack>
          </Card>
        ))}
      </div>
    </VStack>
  )
}