import type { Lesson, Module, Question } from "@/lib/types"

const lessons: Lesson[] = [
  {
    id: "grammar-parts",
    moduleId: "grammar",
    topic: "Parts of speech",
    title: "Name the job a word is doing",
    objectives: [
      "Label a word by its job in this sentence, not by a label it had elsewhere.",
      "Tell a verb from the noun it acts on, and an adverb from the verb it modifies.",
    ],
    explanation:
      "A part of speech is the job a word holds in the sentence in front of you. Nouns name. Verbs assert an action or a state. Adjectives modify nouns. Adverbs modify verbs, adjectives, or other adverbs. The rule is to ask what the word is doing here. The wrong form is the label from a different sentence: calm can modify a noun, while calmly modifies a verb. Calling calmly an adjective breaks the rule because no noun sits next to it for it to modify.",
    rules: [
      "Find the verb before you name anything else.",
      "If the word answers how, when, or where about the verb, it is an adverb.",
      "The same spelling can change jobs. Judge the sentence you were given.",
    ],
    examples: [
      {
        prompt: "In \"The clerk filed the late report,\" which word is the verb?",
        steps: [
          "Clerk and report name things.",
          "Late describes report.",
          "Filed is what the clerk did.",
        ],
        answer: "Filed is the verb.",
      },
    ],
    mistakes: [
      "Naming the first word the verb because it starts the sentence.",
      "Calling every -ly word an adjective.",
    ],
    practiceIds: ["grammar-q01"],
    order: 1,
  },
  {
    id: "grammar-agreement",
    moduleId: "grammar",
    topic: "Subject-verb agreement",
    title: "Match the verb to the real subject",
    objectives: [
      "Ignore a noun inside a prepositional phrase when choosing the verb.",
      "With neither/nor, make the verb agree with the subject closer to it.",
    ],
    explanation:
      "The verb agrees with the subject, not with the noun closest to the eye. Cross out prepositional phrases first. \"The list of duties\" is singular because list is the subject. Duties only names what is on the list, so are treats the wrong word as the subject and breaks agreement. Each, either, and neither are singular. When two subjects are joined by neither/nor or either/or, the verb agrees with the nearer subject. Matching the farther subject instead leaves the nearer one disagreeing.",
    rules: [
      "Cross out of-phrases before you choose is or are.",
      "Each, either, and neither take a singular verb.",
      "After nor, agree with the subject that nor introduces.",
    ],
    examples: [
      {
        prompt: "The stack of files (is / are) on the cabinet.",
        steps: [
          "Cross out \"of files.\"",
          "The subject left is stack, singular.",
          "Are would agree with files, which is not the subject.",
        ],
        answer: "The stack of files is on the cabinet.",
      },
    ],
    mistakes: [
      "Making the verb agree with the nearest noun.",
      "Treating each as plural because the phrase mentions a group.",
    ],
    practiceIds: ["grammar-q02", "grammar-q03", "grammar-q04"],
    order: 2,
  },
  {
    id: "grammar-tenses",
    moduleId: "grammar",
    topic: "Verb tenses",
    title: "Put the action on the right timeline",
    objectives: [
      "Match simple past to a finished time such as yesterday.",
      "Use future perfect for an action completed before a future deadline.",
    ],
    explanation:
      "Tense places an action relative to now and relative to another action. Yesterday with a finished act takes simple past: sent, not sends. A deadline marked \"by noon tomorrow,\" with the work done before that point, takes future perfect: will have finished. Past perfect had finished needs a past reference point, so it breaks the timeline when the only marker is tomorrow. In a past counterfactual, the if-clause takes had plus the past participle, and the result takes would have. Putting would have in the if-clause, or leaving the result in simple past, breaks that pairing.",
    rules: [
      "A past time word wants a past verb, not a present one.",
      "By plus a future time, for work already complete then, wants will have.",
      "Past counterfactuals pair had in the if-clause with would have in the result.",
    ],
    examples: [
      {
        prompt: "Yesterday the unit (sends / sent) the log.",
        steps: [
          "Yesterday marks a finished time.",
          "Sends is present and fights that marker.",
          "Sent is simple past.",
        ],
        answer: "Yesterday the unit sent the log.",
      },
    ],
    mistakes: [
      "Leaving the verb in the present beside yesterday or last quarter.",
      "Using had finished when the deadline is still in the future.",
    ],
    practiceIds: ["grammar-q05", "grammar-q06", "grammar-q07"],
    order: 3,
  },
  {
    id: "grammar-pronouns",
    moduleId: "grammar",
    topic: "Pronouns",
    title: "Case, possession, and the object slot",
    objectives: [
      "Use object case after a preposition.",
      "Keep its as the possessive and it's as the contraction of it is.",
    ],
    explanation:
      "A pronoun has to match its job. Subject case (I, he, who) fills the subject slot. Object case (me, him, whom) fills the object slot, including the object of a preposition. \"Give the form to I\" fails because to needs an object. Its shows possession and has no apostrophe. It's always means it is or it has. Their is plural, so it does not possess for a singular unit. Whom is the object form. If you can answer the clause with him, use whom. Who in that object slot uses the subject form where the sentence needs an object.",
    rules: [
      "After to, for, between, or than when it is a preposition, use object case.",
      "If you can replace the word with it is, write it's. Otherwise write its.",
      "Whom follows a verb or preposition that needs an object. Who does not.",
    ],
    examples: [
      {
        prompt: "Give the form to (I / me).",
        steps: [
          "To is a preposition.",
          "The pronoun is its object.",
          "I is subject case and cannot be that object.",
        ],
        answer: "Give the form to me.",
      },
    ],
    mistakes: [
      "Writing it's for possession because an apostrophe looks polite.",
      "Choosing who whenever the word sits at the start of the sentence.",
    ],
    practiceIds: ["grammar-q08", "grammar-q09", "grammar-q10"],
    order: 4,
  },
  {
    id: "grammar-prepositions",
    moduleId: "grammar",
    topic: "Prepositions",
    title: "The small word the idiom requires",
    objectives: [
      "Pick the preposition that matches the physical relationship.",
      "Keep the preposition that a verb such as comply already requires.",
    ],
    explanation:
      "A preposition shows how a noun relates to the rest of the sentence: on a surface, into a space, with a rule. The memo is on the clipboard because it rests on a surface. Into would mean the memo is moving to the inside, which the sentence does not claim, so the relation is false. Some verbs bring their own preposition. Comply takes with. Comply to borrows the preposition that belongs to adhere or listen and breaks the idiom, even though to is a real preposition in other sentences.",
    rules: [
      "On is a surface. Into is movement to the inside.",
      "Learn the preposition with the verb: comply with, not comply to.",
      "A grammatical preposition can still be the wrong one for this verb.",
    ],
    examples: [
      {
        prompt: "Staff must comply (to / with) the posted hours.",
        steps: [
          "The verb is comply.",
          "The idiom is comply with.",
          "To is a different verb's preposition.",
        ],
        answer: "Staff must comply with the posted hours.",
      },
    ],
    mistakes: [
      "Choosing a preposition because it is common, not because it fits the verb.",
      "Using into for something that is already resting in place.",
    ],
    practiceIds: ["grammar-q11"],
    order: 5,
  },
  {
    id: "grammar-articles",
    moduleId: "grammar",
    topic: "Articles",
    title: "A, an, and the",
    objectives: [
      "Choose an before a vowel sound, including a silent h.",
      "Use the when the noun is already identified or is unique in the context.",
    ],
    explanation:
      "Articles mark whether the noun is new, known, or unique. A and an introduce a singular count noun the listener does not yet identify. An is used before a vowel sound, so an hour and an unsigned copy are right. A unsigned fails because unsigned starts with a vowel sound, and the article's form no longer matches that sound. The points to a noun already identified, or to a unique thing such as the Pacific Ocean in ordinary English. Using a with that unique name pretends there are several, and dropping the article leaves a singular proper name that standard English does not leave bare.",
    rules: [
      "Use an before a vowel sound, not merely before a vowel letter.",
      "Use the for a specific noun already on the table, or for a unique name that takes the.",
      "A singular count noun needs an article. Do not leave it bare.",
    ],
    examples: [
      {
        prompt: "No particular copy has been mentioned. \"Please send ___ unsigned copy.\"",
        steps: [
          "The copy is new, so the is too specific.",
          "Unsigned starts with a vowel sound.",
          "An matches that sound. A does not.",
        ],
        answer: "Please send an unsigned copy.",
      },
    ],
    mistakes: [
      "Choosing a or an by spelling alone, ignoring a silent h.",
      "Using the for the first mention of an ordinary singular noun.",
    ],
    practiceIds: ["grammar-q12", "grammar-q13"],
    order: 6,
  },
  {
    id: "grammar-conjunctions",
    moduleId: "grammar",
    topic: "Conjunctions",
    title: "Join clauses with the relation you mean",
    objectives: [
      "Use but for contrast and and for addition.",
      "Pair neither with nor, and keep the two sides parallel.",
    ],
    explanation:
      "A coordinating conjunction has to name the real relationship. And adds. But contrasts. Or offers alternatives. \"The form is short, but the deadline is Thursday noon\" contrasts ease with a tight deadline. And would claim the two facts are simply stacked, which hides the contrast the sentence is built on. Correlative pairs stay intact: neither goes with nor, not with or. Or after neither breaks the pair and leaves the negative unfinished. The two sides of the pair should share the same shape: neither print nor file, not neither print nor she files.",
    rules: [
      "Use but when the second clause pushes against the first.",
      "Neither takes nor. Either takes or.",
      "Keep both sides of the pair in the same grammatical shape.",
    ],
    examples: [
      {
        prompt: "She will neither print the log (or / nor) file it.",
        steps: [
          "The sentence opened with neither.",
          "The matching closer is nor.",
          "Or would belong with either.",
        ],
        answer: "She will neither print the log nor file it.",
      },
    ],
    mistakes: [
      "Using and for every join, including a contrast.",
      "Mixing neither with or.",
    ],
    practiceIds: ["grammar-q14", "grammar-q15"],
    order: 7,
  },
  {
    id: "grammar-construction",
    moduleId: "grammar",
    topic: "Sentence construction",
    title: "A subject, a verb, and a clean join",
    objectives: [
      "Require a subject and a finite verb before calling a group of words a sentence.",
      "Join two independent clauses with a conjunction or a semicolon, not a comma alone.",
    ],
    explanation:
      "A sentence needs a subject and a finite verb, and it cannot be left hanging off because or and. \"Because the closet is locked\" is a dependent clause used as a sentence, so it is a fragment. The missing main clause is what the because was supposed to explain. Two independent clauses cannot be glued with a comma alone. \"The door locked, the clerk waited\" is a comma splice. The comma does not show how the clauses relate. Adding so, or using a semicolon, supplies the missing join. A comma in the wrong place, as in \"locked so, the clerk,\" splits the conjunction from the clause it introduces.",
    rules: [
      "A word group that starts with because still needs a main clause.",
      "Comma plus no conjunction between two sentences is a splice.",
      "Put the coordinating conjunction between the clauses, with the comma before it.",
    ],
    examples: [
      {
        prompt: "Which is complete: \"Because the closet is locked.\" or \"The closet is locked.\"?",
        steps: [
          "Because leaves the reader waiting for a result.",
          "The second group has a subject, closet, and a verb, is.",
          "It does not depend on a missing clause.",
        ],
        answer: "The closet is locked.",
      },
    ],
    mistakes: [
      "Accepting a dependent clause because it contains a verb.",
      "Fixing a splice by moving the comma instead of adding a conjunction.",
    ],
    practiceIds: ["grammar-q16", "grammar-q17"],
    order: 8,
  },
  {
    id: "grammar-correction",
    moduleId: "grammar",
    topic: "Sentence correction",
    title: "Repair the structure without changing the fact",
    objectives: [
      "Find the word the opening phrase actually describes.",
      "Revise so that the actor of that phrase is the subject of the main clause.",
    ],
    explanation:
      "Sentence correction keeps the intended fact and fixes the structure. A leading phrase attaches to the subject that follows it. In \"While sorting the mail, the clock struck noon,\" the subject clock is the thing sorting, which is not the intended fact. The wrong form breaks the modifier rule: the phrase and the subject do not name the same actor. The repair names the real actor as the subject, or moves the actor into the opening phrase: \"While the clerk was sorting the mail, the clock struck noon.\" Deleting a comma, or swapping noon into the subject, does not give the sorting phrase a person who can sort.",
    rules: [
      "Read the opening phrase, then ask whether the subject can do that action.",
      "Name the real actor in the subject or inside the phrase.",
      "Do not \"fix\" a dangling modifier by only removing a comma.",
    ],
    examples: [
      {
        prompt: "While sorting the mail, the clock struck noon.",
        steps: [
          "The opening phrase needs someone who sorts.",
          "The clock cannot sort mail.",
          "Put the clerk in the opening phrase and leave the clock as the subject of struck.",
        ],
        answer: "While the clerk was sorting the mail, the clock struck noon.",
      },
    ],
    mistakes: [
      "Treating a dangling modifier as a punctuation problem only.",
      "Changing the fact, such as who struck what, while repairing the grammar.",
    ],
    practiceIds: ["grammar-q18"],
    order: 9,
  },
  {
    id: "grammar-errors",
    moduleId: "grammar",
    topic: "Error identification",
    title: "Find the one form that breaks a rule",
    objectives: [
      "Test agreement, idiom, and case before you call a sentence clean.",
      "Leave a sentence alone when every form in it is standard.",
    ],
    explanation:
      "Error identification asks which sentence already contains a broken rule, not which sentence you would phrase more elegantly. \"Each of the reports have a signature\" breaks agreement: each is singular, so the verb must be has. Have agrees with reports, the object of of. A sentence can sound brisk and still be nonstandard. Irregardless is not a standard negative of regardless. It stacks ir- and -less, two negatives, on regard. Regardless of the notice is the standard form. Between you and me is already correct object case. Do not \"find\" an error by rewriting a clean sentence into a different style.",
    rules: [
      "Check the real subject before you blame the nearest noun.",
      "Reject nonstandard doubles such as irregardless.",
      "If case, agreement, and the idiom all hold, the sentence is not the error.",
    ],
    examples: [
      {
        prompt: "Each of the reports have a signature.",
        steps: [
          "Cross out \"of the reports.\"",
          "Each is singular.",
          "Have should be has.",
        ],
        answer: "That sentence is the error. The repair is \"Each of the reports has a signature.\"",
      },
    ],
    mistakes: [
      "Flagging a correct object pronoun such as me after between.",
      "Calling a sentence wrong because it is short.",
    ],
    practiceIds: ["grammar-q19", "grammar-q20"],
    order: 10,
  },
  {
    id: "grammar-vocabulary",
    moduleId: "grammar",
    topic: "Vocabulary",
    title: "The meaning that fits the work",
    objectives: [
      "Choose the word whose definition matches the job in the sentence.",
      "Reject a near neighbor that names a different action.",
    ],
    explanation:
      "Vocabulary items ask for the word that does the work the sentence describes. Compile means to gather material into one list or collection. In \"Compile the names before noon,\" the clerk is assembling names, not hiding, erasing, or translating them. Those neighbors fail because each names a different action. A precise word is not a fancier word. If the definition does not match the object of the verb, the choice is wrong even when it appears in offices.",
    rules: [
      "Define the word, then substitute the definition.",
      "The object of the verb has to survive the substitution.",
      "Reject a synonym of a nearby idea if it is not a synonym of this word.",
    ],
    examples: [
      {
        prompt: "Compile the names before noon.",
        steps: [
          "Compile means gather into a list.",
          "Names can be gathered into a list.",
          "Erase would remove them, which is a different task.",
        ],
        answer: "Compile most nearly means gather into one list.",
      },
    ],
    mistakes: [
      "Picking the hardest-looking word.",
      "Using a meaning that fits a different object.",
    ],
    practiceIds: ["grammar-q21"],
    order: 11,
  },
  {
    id: "grammar-synonyms",
    moduleId: "grammar",
    topic: "Synonyms and antonyms",
    title: "Same meaning, or the opposite",
    objectives: [
      "Match a synonym to the sense the sentence is using.",
      "Match an antonym to that same sense, not to a different meaning of the word.",
    ],
    explanation:
      "A synonym can replace the word without changing the sentence's sense. An antonym reverses that sense. Brief in \"a brief delay\" means short, so a legal brief is the wrong sense and cannot be the synonym. Permanent does not mean short, and it is closer to an opposite of a short delay than to a synonym. Scarce means in short supply. Its antonym in \"Toner is scarce\" is plentiful. Empty fails as the antonym of scarce because scarce toner is not the same claim as no toner, and rare is a near synonym, not an opposite. The rule is to lock the sense first. The wrong form uses another dictionary entry, or it walks sideways instead of to the opposite.",
    rules: [
      "Read the word inside the phrase before you look at choices.",
      "A synonym must fit the same slot. An antonym must flip it.",
      "Do not treat a related workplace noun as the meaning of an adjective.",
    ],
    examples: [
      {
        prompt: "In \"a brief delay,\" brief most nearly means what?",
        steps: [
          "Delay is a span of time.",
          "Brief describes that span as short.",
          "The legal-document meaning does not modify delay.",
        ],
        answer: "Short.",
      },
    ],
    mistakes: [
      "Jumping to a second meaning that the noun beside the word cannot take.",
      "Choosing a mild cousin when the question asks for an opposite.",
    ],
    practiceIds: ["grammar-q22", "grammar-q23"],
    order: 12,
  },
  {
    id: "grammar-usage",
    moduleId: "grammar",
    topic: "Proper word usage",
    title: "The word that means this, not its neighbor",
    objectives: [
      "Use affect as the verb that means to influence.",
      "Keep fewer for count nouns and less for mass nouns.",
    ],
    explanation:
      "Proper usage separates words that offices mix. Affect is the verb meaning to influence: \"The new rule will affect the schedule.\" Effect as a verb means to bring something into being. \"Will effect the schedule\" claims the rule creates the schedule, which is a different statement, so it breaks the intended meaning. Affect does not take on. Fewer modifies plural count nouns: fewer files. Less modifies mass nouns: less paper. Fewer paper treats a mass noun as countable. Less files treats a count noun as a mass. The grammatical form is the one that matches both the part of speech and the count.",
    rules: [
      "Affect is the usual verb for influence. Effect is the usual noun for result.",
      "Fewer for things you can count. Less for what you measure.",
      "Do not add a preposition the verb does not take.",
    ],
    examples: [
      {
        prompt: "The new rule will (affect / effect) the schedule.",
        steps: [
          "The intended meaning is influence, not bring into being.",
          "Affect is that verb.",
          "Effect here would change the meaning.",
        ],
        answer: "The new rule will affect the schedule.",
      },
    ],
    mistakes: [
      "Choosing effect whenever the sentence looks formal.",
      "Using less with a plural count noun such as files or errors.",
    ],
    practiceIds: ["grammar-q24"],
    order: 13,
  },
  {
    id: "grammar-paragraph",
    moduleId: "grammar",
    topic: "Paragraph organization",
    title: "Old information first, then the result",
    objectives: [
      "Open with a sentence that does not point backward.",
      "Place therefore after the fact it concludes from.",
    ],
    explanation:
      "A paragraph's order is part of its grammar. The first sentence has to stand without a missing antecedent. Therefore, this, and it point backward, so they cannot open unless the previous sentence is already in the paragraph. \"Therefore the unit marked the log late\" fails as a first sentence because therefore has no earlier fact to conclude from. The sentence that introduces the actor and the event belongs first: \"Unit 4 sent a log with twelve blank fields.\" Only then can a sentence with this or therefore attach. The wrong order is not a style preference. It leaves a pointer with nothing to point at.",
    rules: [
      "Sentences that begin with therefore, this, or it usually follow the fact they refer to.",
      "The first sentence should name the actor and the event.",
      "Cause precedes the result word that depends on it.",
    ],
    examples: [
      {
        prompt:
          "Which comes first: \"Therefore the unit marked the log late\" or \"Unit 4 sent a log with twelve blank fields\"?",
        steps: [
          "Therefore needs a reason already stated.",
          "The Unit 4 sentence states the event and needs nothing before it.",
          "The result sentence follows.",
        ],
        answer: "Start with Unit 4 sending the log that had twelve blank fields.",
      },
    ],
    mistakes: [
      "Leading with therefore because it sounds like a topic sentence.",
      "Opening on it or this when the noun has not been named.",
    ],
    practiceIds: ["grammar-q25"],
    order: 14,
  },
]

const questions: Question[] = [
  {
    id: "grammar-q01",
    moduleId: "grammar",
    topic: "Parts of speech",
    difficulty: "beginner",
    kind: "mcq",
    prompt: "In \"She answered calmly,\" which word is an adverb?",
    choices: [
      { id: "a", text: "She" },
      { id: "b", text: "answered" },
      { id: "c", text: "calmly" },
      { id: "d", text: "The sentence has no adverb." },
    ],
    correctChoiceId: "c",
    explanation:
      "Calmly modifies the verb answered and tells how, so it is an adverb. She is a pronoun, the subject. Answered is the verb being modified, not an adverb. Saying the sentence has no adverb ignores the how-word attached to the verb.",
    hint: "Ask which word tells how she answered.",
  },
  {
    id: "grammar-q02",
    moduleId: "grammar",
    topic: "Subject-verb agreement",
    difficulty: "beginner",
    kind: "mcq",
    prompt: "Choose the sentence that is already correct.",
    choices: [
      { id: "a", text: "The list of duties are posted in the break room." },
      { id: "b", text: "The list of duties is posted in the break room." },
      { id: "c", text: "The list of duties were posted in the break room." },
      { id: "d", text: "The list of duties have been posted in the break room." },
    ],
    correctChoiceId: "b",
    explanation:
      "List is the singular subject, so is agrees with it. Duties sits in the prepositional phrase of duties and does not control the verb. Are, were, and have been are plural and agree with duties instead of list.",
    hint: "Cross out \"of duties\" and read the subject that remains.",
  },
  {
    id: "grammar-q03",
    moduleId: "grammar",
    topic: "Subject-verb agreement",
    difficulty: "intermediate",
    kind: "mcq",
    prompt: "Choose the sentence that is already correct.",
    choices: [
      { id: "a", text: "Each of the clerks are at the window." },
      { id: "b", text: "Each of the clerks is at the window." },
      { id: "c", text: "Each of the clerks were at the window." },
      { id: "d", text: "Each of the clerks have been at the window." },
    ],
    correctChoiceId: "b",
    explanation:
      "Each is a singular subject, so is is the matching present verb. Clerks is the object of of, not the subject. Are, were, and have been treat each as plural and break the agreement.",
    hint: "The word each decides the number, not the noun inside the of-phrase.",
  },
  {
    id: "grammar-q04",
    moduleId: "grammar",
    topic: "Subject-verb agreement",
    difficulty: "advanced",
    kind: "mcq",
    prompt: "Choose the sentence that is already correct.",
    choices: [
      { id: "a", text: "Neither the lead nor the clerks has signed." },
      { id: "b", text: "Neither the lead nor the clerks have signed." },
      { id: "c", text: "Neither the lead nor the clerks is signed." },
      { id: "d", text: "Neither the lead or the clerks have signed." },
    ],
    correctChoiceId: "b",
    explanation:
      "With neither/nor, the verb agrees with the nearer subject. Clerks is nearer and plural, so have signed agrees. Has signed agrees with lead, the farther subject. Is signed is singular and also turns the clause into a passive that does not mean they put their signatures down. Or cannot close neither. The pair is neither/nor.",
    hint: "After nor, look at the subject closest to the verb.",
  },
  {
    id: "grammar-q05",
    moduleId: "grammar",
    topic: "Verb tenses",
    difficulty: "beginner",
    kind: "mcq",
    prompt: "Choose the sentence that is already correct.",
    choices: [
      { id: "a", text: "Yesterday the unit sends the log." },
      { id: "b", text: "Yesterday the unit sent the log." },
      { id: "c", text: "Yesterday the unit will send the log." },
      { id: "d", text: "Yesterday the unit is sending the log." },
    ],
    correctChoiceId: "b",
    explanation:
      "Yesterday marks a finished past time, so sent, the simple past, fits. Sends and is sending are present forms and contradict yesterday. Will send places the action in the future, which yesterday cannot do.",
    hint: "Match the verb to the time word yesterday.",
  },
  {
    id: "grammar-q06",
    moduleId: "grammar",
    topic: "Verb tenses",
    difficulty: "intermediate",
    kind: "mcq",
    prompt: "By noon tomorrow, the clerk ____ the count.",
    choices: [
      { id: "a", text: "finished" },
      { id: "b", text: "finishes" },
      { id: "c", text: "will have finished" },
      { id: "d", text: "had finished" },
    ],
    correctChoiceId: "c",
    explanation:
      "By noon tomorrow sets a future deadline, and the count is complete before that point, so the future perfect will have finished is required. Finished is simple past and has no past time here. Finishes is present. Had finished is past perfect and needs an earlier past event, not a tomorrow deadline.",
    hint: "By plus a future clock time calls for will have when the work is done before then.",
  },
  {
    id: "grammar-q07",
    moduleId: "grammar",
    topic: "Verb tenses",
    difficulty: "advanced",
    kind: "mcq",
    prompt: "Choose the sentence that is already correct.",
    choices: [
      { id: "a", text: "If the lead had arrived on time, the window opened." },
      {
        id: "b",
        text: "If the lead had arrived on time, the window would have opened.",
      },
      {
        id: "c",
        text: "If the lead would have arrived on time, the window would have opened.",
      },
      { id: "d", text: "If the lead had arrived on time, the window had opened." },
    ],
    correctChoiceId: "b",
    explanation:
      "A past counterfactual uses had arrived in the if-clause and would have opened in the result. Opened is simple past and does not mark a hypothetical result. Would have arrived in the if-clause puts the result form in the condition. Had opened in the result makes two past-perfect clauses and never states the hypothetical consequence.",
    hint: "Had belongs in the if-clause. Would have belongs in the result.",
  },
  {
    id: "grammar-q08",
    moduleId: "grammar",
    topic: "Pronouns",
    difficulty: "beginner",
    kind: "mcq",
    prompt: "Choose the sentence that is already correct.",
    choices: [
      { id: "a", text: "Give the form to I before noon." },
      { id: "b", text: "Give the form to me before noon." },
      { id: "c", text: "Give the form to myself before noon." },
      { id: "d", text: "Give the form to we before noon." },
    ],
    correctChoiceId: "b",
    explanation:
      "To is a preposition, so its object needs object case: me. I and we are subject forms and cannot be objects of to. Myself is reflexive and requires the same person to be the subject of the clause. This clause has no such subject, so the reflexive has nothing to reflect.",
    hint: "The word after to is an object.",
  },
  {
    id: "grammar-q09",
    moduleId: "grammar",
    topic: "Pronouns",
    difficulty: "intermediate",
    kind: "mcq",
    prompt: "The unit lost ____ copy of the log.",
    choices: [
      { id: "a", text: "it's" },
      { id: "b", text: "its" },
      { id: "c", text: "their" },
      { id: "d", text: "its'" },
    ],
    correctChoiceId: "b",
    explanation:
      "Its is the possessive pronoun and correctly marks the unit's copy. It's means it is, which cannot possess copy. Their is plural, but unit is singular here. Its' is not a standard possessive.",
    hint: "If the word means it is, it needs an apostrophe. Possession does not.",
  },
  {
    id: "grammar-q10",
    moduleId: "grammar",
    topic: "Pronouns",
    difficulty: "advanced",
    kind: "mcq",
    prompt: "____ should I ask for the key?",
    choices: [
      { id: "a", text: "Who" },
      { id: "b", text: "Whom" },
      { id: "c", text: "Whose" },
      { id: "d", text: "Whoever" },
    ],
    correctChoiceId: "b",
    explanation:
      "The pronoun is the object of ask: I should ask whom. Him fits that slot, so the object form whom is required. Who and whoever are subject forms. They fit he, not him. Whose is possessive and would need a noun to possess.",
    hint: "Answer the question with him or he. Him calls for whom.",
  },
  {
    id: "grammar-q11",
    moduleId: "grammar",
    topic: "Prepositions",
    difficulty: "beginner",
    kind: "mcq",
    prompt: "Choose the sentence that is already correct.",
    choices: [
      { id: "a", text: "The memo is into the clipboard." },
      { id: "b", text: "The memo is on the clipboard." },
      { id: "c", text: "The memo is among the clipboard." },
      { id: "d", text: "Staff must comply to the posted hours." },
    ],
    correctChoiceId: "b",
    explanation:
      "On matches a memo resting on a surface. Into marks movement to the inside, which this still sentence does not describe. Among needs a group of three or more, and one clipboard is not a group. Comply takes with, so comply to uses the wrong preposition for that verb.",
    hint: "A memo lying on a board needs the surface preposition. Comply has its own.",
  },
  {
    id: "grammar-q12",
    moduleId: "grammar",
    topic: "Articles",
    difficulty: "beginner",
    kind: "mcq",
    prompt:
      "No particular copy has been mentioned yet. Choose the sentence that is already correct.",
    choices: [
      { id: "a", text: "Please send a unsigned copy." },
      { id: "b", text: "Please send an unsigned copy." },
      { id: "c", text: "Please send the unsigned copy." },
      { id: "d", text: "Please send unsigned copy." },
    ],
    correctChoiceId: "b",
    explanation:
      "Unsigned begins with a vowel sound, so an is the matching indefinite article for a new singular count noun. A ignores that sound. The treats one copy as already identified, which the prompt says has not happened. A singular count noun cannot stand with no article, so unsigned copy is incomplete.",
    hint: "New singular noun, vowel sound, no earlier mention.",
  },
  {
    id: "grammar-q13",
    moduleId: "grammar",
    topic: "Articles",
    difficulty: "intermediate",
    kind: "mcq",
    prompt: "Choose the sentence that is already correct.",
    choices: [
      { id: "a", text: "A Pacific Ocean is west of the port office." },
      { id: "b", text: "An Pacific Ocean is west of the port office." },
      { id: "c", text: "The Pacific Ocean is west of the port office." },
      { id: "d", text: "Pacific Ocean is west of the port office." },
    ],
    correctChoiceId: "c",
    explanation:
      "Standard English uses the with this unique geographic name. A and an treat it as one ocean among several unnamed ones, and an also mismatches the consonant sound of Pacific. The bare name drops the article this singular proper name requires.",
    hint: "Unique place names of this kind take the.",
  },
  {
    id: "grammar-q14",
    moduleId: "grammar",
    topic: "Conjunctions",
    difficulty: "beginner",
    kind: "mcq",
    prompt:
      "The form is short, ____ the deadline is Thursday noon. Choose the conjunction that shows contrast.",
    choices: [
      { id: "a", text: "and" },
      { id: "b", text: "but" },
      { id: "c", text: "or" },
      { id: "d", text: "nor" },
    ],
    correctChoiceId: "b",
    explanation:
      "But marks the contrast between a short form and a tight deadline. And only adds the two facts and hides that contrast. Or offers a choice between them, which the sentence is not making. Nor is a negative conjunction and needs a negative partner such as neither.",
    hint: "The second fact pushes against the comfort of the first.",
  },
  {
    id: "grammar-q15",
    moduleId: "grammar",
    topic: "Conjunctions",
    difficulty: "advanced",
    kind: "mcq",
    prompt: "Choose the sentence that is already correct.",
    choices: [
      { id: "a", text: "She will neither print the log or file it." },
      { id: "b", text: "She will neither print the log nor file it." },
      { id: "c", text: "She will neither print the log and file it." },
      { id: "d", text: "She will neither print the log but file it." },
    ],
    correctChoiceId: "b",
    explanation:
      "Neither is completed by nor, and print and file are parallel verb forms. Or belongs with either, so it leaves neither unfinished. And and but are coordinating conjunctions that do not complete the neither pair.",
    hint: "Neither waits for one specific partner.",
  },
  {
    id: "grammar-q16",
    moduleId: "grammar",
    topic: "Sentence construction",
    difficulty: "beginner",
    kind: "mcq",
    prompt: "Which group of words is a complete sentence?",
    choices: [
      { id: "a", text: "Because the closet is locked." },
      { id: "b", text: "The closet is locked." },
      { id: "c", text: "The closet locked after 8:45 and." },
      { id: "d", text: "Locked the closet." },
    ],
    correctChoiceId: "b",
    explanation:
      "The closet is locked has a subject and a finite verb and does not depend on a missing clause. Because the closet is locked is a dependent fragment. It waits for a main clause. The version ending in and leaves the second clause unstarted. Locked the closet has a verb and no subject.",
    hint: "A complete sentence can stand without a missing result or a missing subject.",
  },
  {
    id: "grammar-q17",
    moduleId: "grammar",
    topic: "Sentence construction",
    difficulty: "intermediate",
    kind: "mcq",
    prompt: "Choose the sentence that is correctly joined.",
    choices: [
      { id: "a", text: "The door locked the clerk waited." },
      { id: "b", text: "The door locked, the clerk waited." },
      { id: "c", text: "The door locked, so the clerk waited." },
      { id: "d", text: "The door locked so, the clerk waited." },
    ],
    correctChoiceId: "c",
    explanation:
      "Two independent clauses need a conjunction or a semicolon between them. So supplies that join, and the comma before so is in the standard place. The fused sentence has no join. The comma alone is a splice. The comma after so separates the conjunction from the clause it introduces.",
    hint: "Put the conjunction between the two clauses, not after a stray comma.",
  },
  {
    id: "grammar-q18",
    moduleId: "grammar",
    topic: "Sentence correction",
    difficulty: "intermediate",
    kind: "mcq",
    prompt: "Which revision repairs \"While sorting the mail, the clock struck noon\"?",
    choices: [
      { id: "a", text: "While sorting the mail, the clock struck noon." },
      {
        id: "b",
        text: "While the clerk was sorting the mail, the clock struck noon.",
      },
      { id: "c", text: "While sorting the mail the clock struck noon." },
      { id: "d", text: "Sorting the mail, noon struck the clock." },
    ],
    correctChoiceId: "b",
    explanation:
      "The opening phrase must attach to someone who can sort. Naming the clerk inside the phrase does that, and the clock remains the subject of struck. The original leaves the clock as the sorter. Dropping the comma does not change that attachment. Making noon strike the clock changes the fact and still fails to say who sorted.",
    hint: "The person sorting has to appear in the phrase or as the subject.",
  },
  {
    id: "grammar-q19",
    moduleId: "grammar",
    topic: "Error identification",
    difficulty: "beginner",
    kind: "mcq",
    prompt: "Which sentence contains an error?",
    choices: [
      { id: "a", text: "The stack of files is on the cabinet." },
      { id: "b", text: "The clerks were ready." },
      { id: "c", text: "Each of the reports have a signature." },
      { id: "d", text: "She filed it on Monday." },
    ],
    correctChoiceId: "c",
    explanation:
      "Each is singular, so the verb must be has, not have. Have agrees with reports, which is only the object of of. The stack of files is agrees with the singular subject stack. The clerks were ready agrees in the plural past. She filed it on Monday has a subject, a past verb, and a clear object.",
    hint: "Look for a singular subject word hiding in front of a plural verb.",
  },
  {
    id: "grammar-q20",
    moduleId: "grammar",
    topic: "Error identification",
    difficulty: "advanced",
    kind: "mcq",
    prompt: "Which sentence contains an error?",
    choices: [
      { id: "a", text: "Regardless of the notice, they left." },
      { id: "b", text: "Irregardless of the notice, they left." },
      { id: "c", text: "Between you and me, the count is short." },
      { id: "d", text: "The reason is that the log was blank." },
    ],
    correctChoiceId: "b",
    explanation:
      "Irregardless is not standard English. It doubles a negative on regard. The standard word is regardless. Between takes object case, so you and me is correct, not an error. The reason is that correctly introduces the clause. Was blank agrees with log.",
    hint: "One choice uses a doubled negative that standard English does not accept.",
  },
  {
    id: "grammar-q21",
    moduleId: "grammar",
    topic: "Vocabulary",
    difficulty: "intermediate",
    kind: "mcq",
    prompt: "In \"Compile the names before noon,\" compile most nearly means",
    choices: [
      { id: "a", text: "hide." },
      { id: "b", text: "gather into one list." },
      { id: "c", text: "erase." },
      { id: "d", text: "translate." },
    ],
    correctChoiceId: "b",
    explanation:
      "Compile means to gather items into a collection or list, which is what a clerk does with names before noon. Hide and erase would remove the names. Translate would change their language. None of those is the act of compiling.",
    hint: "Substitute each meaning and see which one still produces a list of names.",
  },
  {
    id: "grammar-q22",
    moduleId: "grammar",
    topic: "Synonyms and antonyms",
    difficulty: "beginner",
    kind: "mcq",
    prompt: "In \"a brief delay,\" brief most nearly means",
    choices: [
      { id: "a", text: "short." },
      { id: "b", text: "a legal document." },
      { id: "c", text: "angry." },
      { id: "d", text: "permanent." },
    ],
    correctChoiceId: "a",
    explanation:
      "Beside delay, brief means short, so short can replace it. A legal document is a different noun sense and cannot describe a delay. Angry is unrelated. Permanent is closer to an opposite of a short delay than to a synonym.",
    hint: "Use the sense that can describe a delay.",
  },
  {
    id: "grammar-q23",
    moduleId: "grammar",
    topic: "Synonyms and antonyms",
    difficulty: "intermediate",
    kind: "mcq",
    prompt: "In \"Toner is scarce this week,\" which word is nearest to the opposite of scarce?",
    choices: [
      { id: "a", text: "rare" },
      { id: "b", text: "plentiful" },
      { id: "c", text: "empty" },
      { id: "d", text: "missing" },
    ],
    correctChoiceId: "b",
    explanation:
      "Scarce means in short supply, so plentiful reverses that sense. Rare is a near synonym, not an opposite. Empty and missing would mean there is no toner, which is a different claim from a short supply and not the direct opposite.",
    hint: "Flip \"not enough\" into \"more than enough,\" not into \"gone.\"",
  },
  {
    id: "grammar-q24",
    moduleId: "grammar",
    topic: "Proper word usage",
    difficulty: "advanced",
    kind: "mcq",
    prompt: "Choose the sentence that is already correct.",
    choices: [
      { id: "a", text: "The new rule will effect the schedule." },
      { id: "b", text: "The new rule will affect the schedule." },
      { id: "c", text: "The new rule will affect on the schedule." },
      { id: "d", text: "There were less files than yesterday." },
    ],
    correctChoiceId: "b",
    explanation:
      "Affect is the verb that means to influence, which is the claim this sentence makes. Effect as a verb means to bring something into being, so will effect the schedule changes the meaning. Affect does not take the preposition on. Files is a plural count noun, so fewer is required. Less files treats a count noun as a mass noun.",
    hint: "Influence is affect. Countable files take fewer, not less.",
  },
  {
    id: "grammar-q25",
    moduleId: "grammar",
    topic: "Paragraph organization",
    difficulty: "intermediate",
    kind: "mcq",
    prompt: "Which sentence should open the paragraph?",
    choices: [
      { id: "a", text: "Therefore the unit marked the log late." },
      { id: "b", text: "Unit 4 sent a log with twelve blank fields." },
      { id: "c", text: "This mistake cost the extra day." },
      { id: "d", text: "It was the reason for the written note." },
    ],
    correctChoiceId: "b",
    explanation:
      "The opening sentence must name the actor and the event without pointing backward. Unit 4 sent a log with twelve blank fields can stand alone. Therefore needs a reason already stated, so it cannot open. This mistake and it both refer to a noun the paragraph has not introduced yet.",
    hint: "Reject any opener that needs an earlier sentence to make sense.",
  },
]

export const grammar: Module = {
  id: "grammar",
  title: "Grammar and usage",
  blurb:
    "Standard English for sentences a supervisor writes. Personal practice, not an official examination.",
  topics: [
    "Parts of speech",
    "Subject-verb agreement",
    "Verb tenses",
    "Pronouns",
    "Prepositions",
    "Articles",
    "Conjunctions",
    "Sentence construction",
    "Sentence correction",
    "Error identification",
    "Vocabulary",
    "Synonyms and antonyms",
    "Proper word usage",
    "Paragraph organization",
  ],
  lessons,
  questions,
  passages: [],
}
