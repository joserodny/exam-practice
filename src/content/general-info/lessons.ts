import type { Lesson } from "@/lib/types"

export const generalInfoLessons: Lesson[] = [
  {
    id: "general-constitution",
    moduleId: "general-info",
    topic: "Philippine Constitution",
    title: "1987 Constitution essentials for public servants",
    objectives: [
      "Locate sovereignty, separation of powers, and bill of rights articles.",
      "Connect CSC merit principles to constitutional language on public office.",
    ],
    explanation:
      "The 1987 Philippine Constitution establishes popular sovereignty, defines the three branches, and lists civil liberties in Article III. For examination-style study, public officers meet loyalty to the Constitution, accountability, and service through law. Personal practice only; cite articles for memory, not as legal advice.",
    rules: [
      "Article II declares sovereignty resides in the people.",
      "Article III is the Bill of Rights.",
      "Article XI covers accountability of public officers.",
    ],
    examples: [
      {
        prompt: "Which article contains the Bill of Rights?",
        steps: ["Bill of Rights lists fundamental liberties.", "It appears in Article III of the 1987 Constitution."],
        answer: "Article III",
      },
    ],
    mistakes: [
      "Confusing Article II state policies with individual rights in Article III.",
      "Assuming local governments are listed in the Bill of Rights.",
    ],
    practiceIds: ["general-info-q01", "general-info-q02"],
    order: 1,
  },
  {
    id: "general-ra6713",
    moduleId: "general-info",
    topic: "R.A. 6713: Code of Conduct and Ethical Standards",
    title: "Norms of conduct under Republic Act No. 6713",
    objectives: [
      "Name the eight norms of conduct in Section 4.",
      "Recognize gift rules and financial disclosure duties.",
    ],
    explanation:
      "Republic Act No. 6713 applies to public officials and employees. Section 4 lists norms including commitment to public interest, professionalism, justness, political neutrality, responsiveness, nationalism, commitment to democracy, and simple living. Gifts with monetary value from regulated parties are restricted. Personal practice summaries only.",
    rules: [
      "Public interest comes before private gain.",
      "Do not accept gifts that influence performance.",
      "File statements of assets, liabilities, and net worth as required.",
    ],
    examples: [
      {
        prompt: "Which norm stresses putting public interest over private interest?",
        steps: [
          "Scan Section 4 norms.",
          "Commitment to public interest is the first listed norm.",
        ],
        answer: "Commitment to public interest",
      },
    ],
    mistakes: [
      "Treating political neutrality as prohibition on all civic activity.",
      "Assuming simple living bans all personal property.",
    ],
    practiceIds: ["general-info-q06", "general-info-q07"],
    order: 2,
  },
  {
    id: "general-peace",
    moduleId: "general-info",
    topic: "Peace and Human Rights",
    title: "Peace obligations and basic human rights frameworks",
    objectives: [
      "Relate constitutional protections to international human rights commitments.",
      "Identify peace-building duties of civil servants in conflict-sensitive service.",
    ],
    explanation:
      "The Constitution protects life, liberty, and due process. The Philippines participates in UN human rights instruments; public servants must uphold dignity in service delivery. Peace work in government includes fair access, transparency, and rejection of discrimination. Practice items paraphrase principles; they are not official policy memos.",
    rules: [
      "Due process appears in Article III, Section 1.",
      "Equal protection of laws is a constitutional guarantee.",
      "Public service should not discriminate on ethnicity, religion, or gender.",
    ],
    examples: [
      {
        prompt: "Which constitutional provision guards against arbitrary deprivation of life, liberty, or property?",
        steps: ["Locate Article III opening sections.", "Section 1 states due process protection."],
        answer: "Article III, Section 1 (due process)",
      },
    ],
    mistakes: [
      "Equating peace only with absence of armed conflict while ignoring fair governance.",
      "Believing human rights apply only in courtrooms, not in front-line service.",
    ],
    practiceIds: ["general-info-q11", "general-info-q12"],
    order: 3,
  },
  {
    id: "general-environment",
    moduleId: "general-info",
    topic: "Environment Management and Protection",
    title: "Environmental duties in Philippine law",
    objectives: [
      "Recognize the state policy to protect and advance the right to a balanced ecology.",
      "Name basic duties under major environmental statutes at a primer level.",
    ],
    explanation:
      "The Constitution Section 16, Article II declares the right to a balanced and healthful ecology. Republic Act No. 9003 (Ecological Solid Waste Management Act) promotes segregation and local responsibility. Republic Act No. 8749 (Clean Air Act) regulates air quality. Public servants apply agency mandates within these frameworks. Personal practice only.",
    rules: [
      "Article II, Section 16 links ecology to generational responsibility.",
      "RA 9003 assigns local government units roles in waste management.",
      "Pollution control agencies implement standards under national law.",
    ],
    examples: [
      {
        prompt: "Which constitutional section speaks of the right to a balanced ecology?",
        steps: ["Article II lists state policies.", "Section 16 covers ecology."],
        answer: "Article II, Section 16",
      },
    ],
    mistakes: [
      "Assuming only the environment department may act on waste issues.",
      "Ignoring local government solid waste plans under RA 9003.",
    ],
    practiceIds: ["general-info-q16", "general-info-q17"],
    order: 4,
  },
]