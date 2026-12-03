import type { Lesson, Module, Passage, Question } from "@/lib/types"

const passages: Passage[] = [
  {
    id: "reading-p-closet",
    moduleId: "reading",
    title: "Supply closet",
    body: "The supply closet on the second floor opens from 8:15 to 8:45 each weekday morning. Staff who need toner or folders must sign the clipboard on the inside of the door. After 8:45 the door is locked, and requests go to the records clerk by the next morning. Weekend coverage is not provided.",
  },
  {
    id: "reading-p-microwave",
    moduleId: "reading",
    title: "Break room microwave",
    body: "The break room microwave was replaced on Monday. The new unit has no popcorn setting. Heat food in short bursts and stay in the room while it runs. A burnt smell last month set off the hallway alarm, and facilities will not reset the panel a second time this quarter.",
  },
  {
    id: "reading-p-swap",
    moduleId: "reading",
    title: "Saturday swap",
    body: "Unit B nurses may swap one Saturday shift each month if both people sign the swap form by Thursday noon. The charge nurse posts the form on the board outside the station. A swap that misses the deadline stays on the original schedule. Overtime is not created by a swap.",
  },
  {
    id: "reading-p-badges",
    moduleId: "reading",
    title: "Records room badges",
    body: "Visitors to the records room wear a blue badge. The badge must be returned to the desk before the visitor leaves the floor. A badge left in a pocket is logged as missing, and the host employee replaces it from the drawer. Contractors use yellow badges and follow the same return rule.",
  },
  {
    id: "reading-p-mail",
    moduleId: "reading",
    title: "Thursday mail sorts",
    body: "The mailroom will sort incoming letters twice on Thursday instead of three times. The morning sort stays at 9:00. The afternoon sort moves from 2:00 to 3:30 because two clerks are in a training class from 1:00 to 3:00. Packages that arrive after 3:30 wait until Friday morning. Supervisors who expect a same-day letter should tell the sender to use the counter drop before noon. The training is only this Thursday. Next week the three daily sorts return. The counter is the window beside the mailroom door, and a letter left there before noon still joins Thursday's work. Clerks will not add a third sort after the class. Staff should not tell a sender that the old 2:00 afternoon sort remains in effect this Thursday. Letters already in the bins at 9:00 are still sorted at that time. The notice does not move Friday's usual schedule, and it does not close the counter.",
  },
  {
    id: "reading-p-paint",
    moduleId: "reading",
    title: "Staff lot lines",
    body: "Facilities will repaint the staff lot lines on the first Saturday of next month. Cars left in rows C and D after Friday at 6 p.m. will be towed to the north overflow lot at the owner's expense. Rows A and B stay open. The shuttle from the overflow lot runs every twenty minutes from 7 a.m. to 9 a.m. only. Staff who work Saturday should park in row A or on the street. The notice does not change visitor parking in front of the main door.",
  },
  {
    id: "reading-p-log",
    moduleId: "reading",
    title: "Quarterly case log",
    body: "The quarterly case log is due to the division office on the last business day of March, June, September, and December. Each unit lead checks the log for blank status fields before sending it. A blank field sends the log back, and the unit has one extra business day to fill it. Last quarter Unit 4 returned a log with twelve blank fields and missed the extra day, so the division marked the unit late. The log is a spreadsheet, not a paper folder. Leads who are out should name a backup in the shared calendar before they leave.",
  },
  {
    id: "reading-p-night",
    moduleId: "reading",
    title: "Night intake window",
    body: "The night desk at the civic intake window closes to new walk-in clients at 7:30 p.m. Clients already in line at 7:30 are served. The desk keeps one clerk until 8:15 to finish those cases and to lock the cash drawer. After 8:15 the window is dark, and the security guard does not hold the door for late arrivals. Last winter the desk stayed open until 9:00 on Thursdays because a grant paid for a second clerk. That grant ended in February. The supervisor wrote that the later hour had been useful, but she also wrote that the office cannot fund it from the regular supply budget. A neighborhood group asked the board to restore the Thursday hour. The board has not voted. Until a vote happens, staff should tell clients the posted hours: Monday through Friday, 8:00 a.m. to 7:30 p.m. for new walk-ins. Phone messages left after 7:30 are returned the next business morning. The supervisor believes a clear script will reduce arguments at the door. She asked clerks to read the posted hours aloud rather than debate whether the old Thursday schedule was better. Clients who need an interpreter should book one before noon on the same day. The interpreter list is on the clipboard behind the desk. A same-day request after noon is accepted only if an interpreter is already in the building for another case. The desk does not call interpreters from home after 5:00 p.m.",
  },
  {
    id: "reading-p-drill",
    moduleId: "reading",
    title: "East warehouse drill",
    body: "The east warehouse runs a fire drill on the second Tuesday of each month at 10:10 a.m. The alarm is a steady tone, not the wavering tone used for severe weather. When the steady tone sounds, staff leave by the nearest marked exit and gather at the painted square in the south lot. Supervisors carry the roster clipboard and check names. Nobody goes back for a coat or a phone. Last month two pickers stayed to finish a pallet because they thought the tone was a test they could ignore. It was the scheduled drill, and the floor lead marked both names as missing for four minutes. The safety officer said the drill only works if the floor is empty. She did not say the two pickers would be suspended. She did say a second miss in the same quarter goes to the personnel file as a written note. Aisles 4 through 6 will be blocked that Tuesday from 9:30 to 11:00 so the drill path stays clear. Orders that must ship before noon should be staged in aisles 1 through 3 the day before. The loading dock door stays open during the drill, but it is an exit for the dock crew only. Office staff on the mezzanine use the west stair, not the dock. The tone lasts three minutes. If it lasts longer, the lead will wave a red card at the south lot, and staff will walk to the street corner rather than wait by the building. Radios stay on channel 2. Personal opinions about how often drills should happen do not change the route. The posted map by the time clock is the route.",
  },
]

const questions: Question[] = [
  {
    id: "reading-q01",
    moduleId: "reading",
    topic: "Main idea",
    difficulty: "beginner",
    kind: "passage",
    prompt: "Which statement is the main idea of the notice?",
    choices: [
      { id: "a", text: "The closet stocks toner and folders." },
      {
        id: "b",
        text: "Weekday access is a short morning window, and a later request waits until the next morning.",
      },
      { id: "c", text: "The records clerk works only on weekends." },
      { id: "d", text: "Staff should stop using folders." },
    ],
    correctChoiceId: "b",
    explanation:
      "The notice says the closet \"opens from 8:15 to 8:45 each weekday morning,\" that after 8:45 \"requests go to the records clerk by the next morning,\" and that \"weekend coverage is not provided.\" Choice B covers that whole instruction. Toner and folders are only examples of what people sign for. The notice never says the clerk works only on weekends, and it never tells staff to stop using folders.",
    hint: "Which choice still fits the hours, the lock, and the weekend sentence together?",
    passageId: "reading-p-closet",
  },
  {
    id: "reading-q02",
    moduleId: "reading",
    topic: "Specific information",
    difficulty: "beginner",
    kind: "passage",
    prompt: "According to the notice, when is the supply closet open?",
    choices: [
      { id: "a", text: "From 8:15 to 8:45 on weekday mornings." },
      { id: "b", text: "All weekday afternoon." },
      { id: "c", text: "On weekends by request." },
      { id: "d", text: "Whenever the records clerk is at the door." },
    ],
    correctChoiceId: "a",
    explanation:
      "The notice states the closet \"opens from 8:15 to 8:45 each weekday morning.\" Afternoons are after the lock, weekends have \"no coverage,\" and the records clerk receives next-morning requests rather than standing at an open door.",
    hint: "Use the clock times written in the first sentence.",
    passageId: "reading-p-closet",
  },
  {
    id: "reading-q03",
    moduleId: "reading",
    topic: "Supporting details",
    difficulty: "beginner",
    kind: "passage",
    prompt: "Which detail supports the instruction to stay in the room while the microwave runs?",
    choices: [
      { id: "a", text: "The unit was replaced on Monday." },
      { id: "b", text: "A burnt smell last month set off the hallway alarm." },
      { id: "c", text: "The new unit has no popcorn setting." },
      { id: "d", text: "Facilities painted the break room this quarter." },
    ],
    correctChoiceId: "b",
    explanation:
      "The notice says to \"stay in the room while it runs\" and then gives the reason: \"A burnt smell last month set off the hallway alarm,\" and facilities \"will not reset the panel a second time this quarter.\" Monday's replacement and the missing popcorn setting are true details, but they do not explain why someone must stay. Painting the room is not in the notice.",
    hint: "Look for the sentence that tells what went wrong last time food burned.",
    passageId: "reading-p-microwave",
  },
  {
    id: "reading-q04",
    moduleId: "reading",
    topic: "Fact vs opinion",
    difficulty: "beginner",
    kind: "passage",
    prompt:
      "True or false: The notice states that the new microwave is safer than the old one.",
    choices: [
      { id: "true", text: "True" },
      { id: "false", text: "False" },
    ],
    correctChoiceId: "false",
    explanation:
      "The notice states facts and instructions: the unit \"was replaced on Monday,\" it \"has no popcorn setting,\" food should be heated \"in short bursts,\" and a burnt smell \"set off the hallway alarm.\" It never compares safety or calls the new unit safer. That judgment would be an opinion the text does not make. True fails because it adds a verdict that is not written.",
    hint: "Separate what the notice reports from a judgment it never makes.",
    passageId: "reading-p-microwave",
  },
  {
    id: "reading-q05",
    moduleId: "reading",
    topic: "Workplace passages",
    difficulty: "beginner",
    kind: "passage",
    prompt:
      "Which reading keeps the action, the deadline, and the consequence in the notice?",
    choices: [
      { id: "a", text: "Either nurse may sign the form alone after Thursday." },
      {
        id: "b",
        text: "Both nurses must sign by Thursday noon, or the Saturday schedule stays as it was.",
      },
      { id: "c", text: "A swap adds overtime pay for both nurses." },
      { id: "d", text: "The form is handed out only on Saturday morning." },
    ],
    correctChoiceId: "b",
    explanation:
      "The notice says nurses may swap \"if both people sign the swap form by Thursday noon,\" and \"a swap that misses the deadline stays on the original schedule.\" One signature is not enough, overtime \"is not created by a swap,\" and the form is posted on the board, not handed out only on Saturday.",
    hint: "Mark the verb the reader must do, the clock time, and what happens if that time is missed.",
    passageId: "reading-p-swap",
  },
  {
    id: "reading-q06",
    moduleId: "reading",
    topic: "Conclusions",
    difficulty: "beginner",
    kind: "passage",
    prompt:
      "True or false: If the two nurses sign the swap form at 2 p.m. on Thursday, the Saturday shift moves to the new names.",
    choices: [
      { id: "true", text: "True" },
      { id: "false", text: "False" },
    ],
    correctChoiceId: "false",
    explanation:
      "The deadline is \"Thursday noon.\" A 2 p.m. signature misses it, and \"a swap that misses the deadline stays on the original schedule.\" The best conclusion is that the Saturday names do not change. True treats a late form as if it still met \"by Thursday noon.\"",
    hint: "Compare 2 p.m. with the noon deadline before you decide the schedule moved.",
    passageId: "reading-p-swap",
  },
  {
    id: "reading-q07",
    moduleId: "reading",
    topic: "Workplace passages",
    difficulty: "intermediate",
    kind: "passage",
    prompt:
      "What must happen before a visitor or a contractor leaves the floor?",
    choices: [
      { id: "a", text: "The blue or yellow badge is returned to the desk." },
      { id: "b", text: "Visitors keep the blue badge as a souvenir." },
      { id: "c", text: "Only contractors return a badge." },
      { id: "d", text: "The host throws away a badge left in a pocket." },
    ],
    correctChoiceId: "a",
    explanation:
      "Visitors \"must\" return the blue badge \"before the visitor leaves the floor,\" and contractors \"follow the same return rule.\" Keeping the badge, limiting the rule to contractors, and throwing a badge away all contradict that rule. A badge left in a pocket is \"logged as missing,\" and the host \"replaces it from the drawer.\"",
    hint: "The color changes. Check whether the return rule changes with it.",
    passageId: "reading-p-badges",
  },
  {
    id: "reading-q08",
    moduleId: "reading",
    topic: "Context clues",
    difficulty: "beginner",
    kind: "passage",
    prompt: "In this notice, \"logged\" most nearly means",
    choices: [
      { id: "a", text: "locked inside the visitor's pocket." },
      { id: "b", text: "written into the record as not returned." },
      { id: "c", text: "handed to a contractor." },
      { id: "d", text: "ignored until the next month." },
    ],
    correctChoiceId: "b",
    explanation:
      "The notice says a badge \"left in a pocket is logged as missing, and the host employee replaces it from the drawer.\" The pocket is the problem, not the place where logging happens, and the next action is a recorded replacement. Nothing says the badge is given to a contractor or ignored.",
    hint: "Use the words \"as missing\" and the replacement that follows.",
    passageId: "reading-p-badges",
  },
  {
    id: "reading-q09",
    moduleId: "reading",
    topic: "Main idea",
    difficulty: "intermediate",
    kind: "passage",
    prompt: "Which statement is the main idea?",
    choices: [
      {
        id: "a",
        text: "This Thursday has two sorts, with a later afternoon sort because of a one-day class, and the usual three sorts return next week.",
      },
      { id: "b", text: "The mailroom is permanently canceling the morning sort." },
      { id: "c", text: "Packages will no longer be accepted on any day." },
      { id: "d", text: "Training classes will replace all clerk work next month." },
    ],
    correctChoiceId: "a",
    explanation:
      "The notice says letters will be sorted \"twice on Thursday instead of three times,\" the afternoon sort \"moves from 2:00 to 3:30\" because of a class, \"the training is only this Thursday,\" and \"next week the three daily sorts return.\" The morning sort \"stays at 9:00.\" Packages after 3:30 wait until Friday morning, which is not a ban on packages. Next month of training is not in the notice.",
    hint: "A main idea has to include both the Thursday change and the sentence about next week.",
    passageId: "reading-p-mail",
  },
  {
    id: "reading-q10",
    moduleId: "reading",
    topic: "Specific information",
    difficulty: "beginner",
    kind: "passage",
    prompt: "On this Thursday, when is the afternoon sort?",
    choices: [
      { id: "a", text: "At 2:00, as usual." },
      { id: "b", text: "At 3:30." },
      { id: "c", text: "At 9:00." },
      { id: "d", text: "It is canceled." },
    ],
    correctChoiceId: "b",
    explanation:
      "The notice says \"the afternoon sort moves from 2:00 to 3:30.\" The 9:00 time is the morning sort, which \"stays.\" The afternoon sort is moved, not canceled.",
    hint: "Find the sentence that names the afternoon sort and a new clock time.",
    passageId: "reading-p-mail",
  },
  {
    id: "reading-q11",
    moduleId: "reading",
    topic: "Logical inferences",
    difficulty: "intermediate",
    kind: "passage",
    prompt: "Which inference is supported by the notice?",
    choices: [
      { id: "a", text: "The mailroom has permanently dropped one daily sort." },
      {
        id: "b",
        text: "Thursday's later afternoon sort is tied to a class that happens only this Thursday.",
      },
      { id: "c", text: "The 9:00 sort was canceled so clerks could attend training." },
      { id: "d", text: "A package that arrives at 4 p.m. Thursday still goes out the same day." },
    ],
    correctChoiceId: "b",
    explanation:
      "The afternoon sort moves \"because two clerks are in a training class from 1:00 to 3:00,\" and \"the training is only this Thursday.\" Next week \"the three daily sorts return,\" so a permanent cut is not supported. The morning sort \"stays at 9:00.\" Packages after 3:30 \"wait until Friday morning,\" so a 4 p.m. package does not go out Thursday.",
    hint: "Join the because-clause to the sentence that says the training is only this Thursday.",
    passageId: "reading-p-mail",
  },
  {
    id: "reading-q12",
    moduleId: "reading",
    topic: "Supporting details",
    difficulty: "intermediate",
    kind: "passage",
    prompt:
      "Which detail supports the instruction that Saturday staff should park in row A or on the street?",
    choices: [
      {
        id: "a",
        text: "Cars left in rows C and D after Friday at 6 p.m. will be towed, while rows A and B stay open.",
      },
      { id: "b", text: "Visitor parking in front of the main door will be closed." },
      { id: "c", text: "The shuttle runs all Saturday afternoon." },
      { id: "d", text: "Rows C and D are the only rows that stay open." },
    ],
    correctChoiceId: "a",
    explanation:
      "Saturday staff are told to \"park in row A or on the street\" after the notice says cars in \"rows C and D after Friday at 6 p.m. will be towed\" and \"rows A and B stay open.\" Visitor parking \"does not change.\" The shuttle runs \"from 7 a.m. to 9 a.m. only,\" not all afternoon. C and D are the rows that are towed, not the rows left open.",
    hint: "The instruction is about where a car will still be there on Saturday morning.",
    passageId: "reading-p-paint",
  },
  {
    id: "reading-q13",
    moduleId: "reading",
    topic: "Logical inferences",
    difficulty: "intermediate",
    kind: "passage",
    prompt:
      "A staff member whose car is towed and who starts work at 11 a.m. on that Saturday wants the overflow shuttle. Which inference is supported?",
    choices: [
      { id: "a", text: "The shuttle will still be running at 11 a.m." },
      {
        id: "b",
        text: "The published shuttle hours end before an 11 a.m. start, so this person cannot count on that ride.",
      },
      { id: "c", text: "Row B will also be towed at 6 p.m. Friday." },
      { id: "d", text: "The notice forbids street parking." },
    ],
    correctChoiceId: "b",
    explanation:
      "The shuttle \"runs every twenty minutes from 7 a.m. to 9 a.m. only.\" An 11 a.m. start falls outside that window. Rows A and B \"stay open,\" so row B is not towed. Saturday staff \"should park in row A or on the street,\" which allows street parking rather than forbidding it.",
    hint: "Compare 11 a.m. with the only hours the shuttle sentence gives.",
    passageId: "reading-p-paint",
  },
  {
    id: "reading-q14",
    moduleId: "reading",
    topic: "Assumptions",
    difficulty: "advanced",
    kind: "passage",
    prompt: "Publishing the shuttle schedule assumes that",
    choices: [
      { id: "a", text: "every employee begins work at 7 a.m." },
      {
        id: "b",
        text: "some people who must retrieve a towed car may need a ride from the overflow lot in the early morning.",
      },
      { id: "c", text: "visitor cars in front of the main door will be towed." },
      { id: "d", text: "the repainting itself takes twenty minutes." },
    ],
    correctChoiceId: "b",
    explanation:
      "The notice spends a sentence on a shuttle \"from the overflow lot\" limited to \"7 a.m. to 9 a.m.\" That detail is useful only if some drivers whose cars were towed may need an early ride. It does not say every shift starts at 7. Visitor parking \"does not change.\" Twenty minutes is the gap between shuttle runs, not the time needed to paint the lines.",
    hint: "Ask why a writer would mention a ride from the overflow lot at all.",
    passageId: "reading-p-paint",
  },
  {
    id: "reading-q15",
    moduleId: "reading",
    topic: "Specific information",
    difficulty: "beginner",
    kind: "passage",
    prompt: "If a blank status field sends the log back, how long does the unit have to fill it?",
    choices: [
      { id: "a", text: "One extra business day." },
      { id: "b", text: "Twelve business days." },
      { id: "c", text: "Until the following quarter, with no extra day." },
      { id: "d", text: "One extra calendar month." },
    ],
    correctChoiceId: "a",
    explanation:
      "The notice says \"a blank field sends the log back, and the unit has one extra business day to fill it.\" Twelve is the number of blank fields in Unit 4's log, not the length of the extension. The extra day is the grace period. A month is not stated.",
    hint: "Do not borrow the number twelve from Unit 4's blanks.",
    passageId: "reading-p-log",
  },
  {
    id: "reading-q16",
    moduleId: "reading",
    topic: "Conclusions",
    difficulty: "intermediate",
    kind: "passage",
    prompt: "Which conclusion is best supported?",
    choices: [
      { id: "a", text: "Paper folders are still accepted in place of the spreadsheet." },
      {
        id: "b",
        text: "Blank fields plus a missed extra day can cause the division to mark a unit late.",
      },
      { id: "c", text: "Unit 4 no longer has to submit a case log." },
      { id: "d", text: "The log is due on the first business day of every month." },
    ],
    correctChoiceId: "b",
    explanation:
      "Unit 4 \"returned a log with twelve blank fields and missed the extra day, so the division marked the unit late.\" The \"so\" ties the late mark to those two facts. The log \"is a spreadsheet, not a paper folder.\" Nothing releases Unit 4 from later logs. The due dates are \"the last business day of March, June, September, and December,\" not the first day of every month.",
    hint: "Follow the word \"so\" in the Unit 4 sentence.",
    passageId: "reading-p-log",
  },
  {
    id: "reading-q17",
    moduleId: "reading",
    topic: "Assumptions",
    difficulty: "intermediate",
    kind: "passage",
    prompt: "The instruction to name a backup assumes that",
    choices: [
      { id: "a", text: "a lead's absence cancels the quarterly log." },
      {
        id: "b",
        text: "a complete log may still be due when the lead is away, so someone else must be ready to cover it.",
      },
      { id: "c", text: "the division prefers blank fields when a lead is out." },
      { id: "d", text: "Unit 4 is the backup for every other unit." },
    ],
    correctChoiceId: "b",
    explanation:
      "The notice tells leads who are out to \"name a backup in the shared calendar before they leave,\" after explaining that a complete log is due on a fixed business day. The unstated premise is that the duty continues during the absence. Blank fields send the log back, so the division does not prefer them. Unit 4 is an example of a late unit, not the named backup for everyone. Absence does not cancel the due date.",
    hint: "A backup is named only if the job still has to be done by someone.",
    passageId: "reading-p-log",
  },
  {
    id: "reading-q18",
    moduleId: "reading",
    topic: "Main idea",
    difficulty: "intermediate",
    kind: "passage",
    prompt: "Which statement is the main idea?",
    choices: [
      {
        id: "a",
        text: "New walk-ins stop at 7:30 p.m., the old Thursday 9:00 hour is not funded now, and clerks should state the posted hours.",
      },
      { id: "b", text: "The board has already voted to restore the Thursday 9:00 hour." },
      { id: "c", text: "Interpreters must be called from home after 5:00 p.m." },
      { id: "d", text: "The security guard keeps the door open for people who arrive at 8:30." },
    ],
    correctChoiceId: "a",
    explanation:
      "The passage says the desk \"closes to new walk-in clients at 7:30 p.m.,\" the grant \"ended in February,\" the office \"cannot fund\" the later hour from the supply budget, \"the board has not voted,\" and until then staff \"should tell clients the posted hours.\" Calling interpreters from home is refused after 5:00 p.m. After 8:15 \"the security guard does not hold the door.\"",
    hint: "The main idea has to cover the posted hours and the unfunded Thursday hour, not one service detail alone.",
    passageId: "reading-p-night",
  },
  {
    id: "reading-q19",
    moduleId: "reading",
    topic: "Logical inferences",
    difficulty: "intermediate",
    kind: "passage",
    prompt:
      "True or false: A clerk may tell a client that the desk still closes at 9:00 on Thursdays.",
    choices: [
      { id: "true", text: "True" },
      { id: "false", text: "False" },
    ],
    correctChoiceId: "false",
    explanation:
      "The 9:00 Thursday hour existed \"last winter\" because \"a grant paid for a second clerk,\" and \"that grant ended in February.\" \"The board has not voted.\" \"Until a vote happens, staff should tell clients the posted hours,\" which stop new walk-ins at 7:30 p.m. True would revive a schedule the passage says is not the current script.",
    hint: "Check whether the grant and the board vote leave the old Thursday hour in force.",
    passageId: "reading-p-night",
  },
  {
    id: "reading-q20",
    moduleId: "reading",
    topic: "Author purpose and tone",
    difficulty: "intermediate",
    kind: "passage",
    prompt: "The passage is written mainly to",
    choices: [
      { id: "a", text: "praise the neighborhood group for its request." },
      {
        id: "b",
        text: "direct clerks to state the posted hours and the rules for late arrivals, phones, and interpreters.",
      },
      { id: "c", text: "mock clients who argue at the door." },
      { id: "d", text: "ask staff to debate whether the old Thursday hour was better." },
    ],
    correctChoiceId: "b",
    explanation:
      "The supervisor \"asked clerks to read the posted hours aloud rather than debate,\" and the passage then states the walk-in cutoff, the 8:15 close, next-morning phone returns, and the interpreter booking rule. The tone is direct and instructional. The neighborhood group is mentioned only as having asked for a vote. Debate is what clerks are told not to do. Nothing mocks clients.",
    hint: "Ask what a clerk is supposed to do after reading the passage.",
    passageId: "reading-p-night",
  },
  {
    id: "reading-q21",
    moduleId: "reading",
    topic: "Fact vs opinion",
    difficulty: "advanced",
    kind: "passage",
    prompt: "Which statement from the passage is an opinion?",
    choices: [
      { id: "a", text: "The grant ended in February." },
      { id: "b", text: "The later hour had been useful." },
      {
        id: "c",
        text: "Phone messages left after 7:30 are returned the next business morning.",
      },
      { id: "d", text: "The board has not voted." },
    ],
    correctChoiceId: "b",
    explanation:
      "The supervisor \"wrote that the later hour had been useful.\" Useful is her judgment. The grant's February end, the next-morning phone rule, and the fact that \"the board has not voted\" are stated as facts, not evaluations.",
    hint: "A fact can be checked on a calendar or a posted rule. An opinion evaluates.",
    passageId: "reading-p-night",
  },
  {
    id: "reading-q22",
    moduleId: "reading",
    topic: "Context clues",
    difficulty: "intermediate",
    kind: "passage",
    prompt: "In this notice, \"staged\" most nearly means",
    choices: [
      { id: "a", text: "performed for an audience in the south lot." },
      { id: "b", text: "placed in aisles 1 through 3 ahead of the drill." },
      { id: "c", text: "canceled so the dock can close." },
      { id: "d", text: "left in aisles 4 through 6 during the alarm." },
    ],
    correctChoiceId: "b",
    explanation:
      "Orders that \"must ship before noon should be staged in aisles 1 through 3 the day before,\" because aisles 4 through 6 \"will be blocked\" during the drill. The clue is \"the day before\" plus a named place. The sentence is about orders, not a performance. Staging is preparation, not cancellation, and it moves orders out of the blocked aisles.",
    hint: "Read the time phrase \"the day before\" and the aisle numbers next to the word.",
    passageId: "reading-p-drill",
  },
  {
    id: "reading-q23",
    moduleId: "reading",
    topic: "Specific information",
    difficulty: "beginner",
    kind: "passage",
    prompt:
      "True or false: Office staff on the mezzanine should leave by the loading dock door.",
    choices: [
      { id: "true", text: "True" },
      { id: "false", text: "False" },
    ],
    correctChoiceId: "false",
    explanation:
      "The notice says \"office staff on the mezzanine use the west stair, not the dock.\" The dock door \"is an exit for the dock crew only.\" True gives the mezzanine the exit the notice withholds.",
    hint: "Find the sentence that names the mezzanine and an exit.",
    passageId: "reading-p-drill",
  },
  {
    id: "reading-q24",
    moduleId: "reading",
    topic: "Author purpose and tone",
    difficulty: "beginner",
    kind: "passage",
    prompt: "The author's main purpose is to",
    choices: [
      { id: "a", text: "entertain readers with the story of two pickers." },
      {
        id: "b",
        text: "tell staff how to leave and where to gather when the steady tone sounds.",
      },
      { id: "c", text: "argue that fire drills should happen less often." },
      { id: "d", text: "sell radios set to channel 2." },
    ],
    correctChoiceId: "b",
    explanation:
      "Most of the notice directs behavior: leave by \"the nearest marked exit,\" gather at \"the painted square in the south lot,\" and follow \"the posted map.\" The picker story is an example, not the purpose. \"Personal opinions about how often drills should happen do not change the route,\" so the author is not arguing for fewer drills. Channel 2 is an instruction, not a sales pitch. The tone is plain and directive.",
    hint: "The purpose is the job the whole notice does, not the most vivid anecdote.",
    passageId: "reading-p-drill",
  },
  {
    id: "reading-q25",
    moduleId: "reading",
    topic: "Conclusions",
    difficulty: "advanced",
    kind: "passage",
    prompt: "Which conclusion is best supported?",
    choices: [
      { id: "a", text: "The two pickers were suspended after last month's drill." },
      {
        id: "b",
        text: "One miss is not described as a suspension, and a second miss in the same quarter becomes a written note in the personnel file.",
      },
      { id: "c", text: "The wavering tone is the signal to start the fire drill." },
      { id: "d", text: "Staff may go back for a phone if the tone lasts under three minutes." },
    ],
    correctChoiceId: "b",
    explanation:
      "The officer \"did not say the two pickers would be suspended.\" She \"did say a second miss in the same quarter goes to the personnel file as a written note.\" The fire alarm is \"a steady tone, not the wavering tone used for severe weather.\" \"Nobody goes back for a coat or a phone.\"",
    hint: "Keep the suspension sentence and the second-miss sentence together.",
    passageId: "reading-p-drill",
  },
]

const lessons: Lesson[] = [
  {
    id: "reading-main-idea",
    moduleId: "reading",
    topic: "Main idea",
    title: "The claim the whole passage serves",
    objectives: [
      "Separate the topic from the claim the author commits to.",
      "Reject a true detail that is too narrow to cover every paragraph.",
    ],
    explanation:
      "Read the passage once for the job it is doing: warning, instructing, comparing, or recording. The main idea is the sentence you could place above every paragraph without leaving a paragraph out. A vivid detail is evidence for that idea. Technique: paraphrase the whole passage in one sentence before you look at the choices, then test each choice against the first and last paragraphs.",
    rules: [
      "Write one sentence that still fits if any single example is removed.",
      "If a choice ignores the last paragraph, treat it as a detail.",
      "If a choice adds a judgment the passage never makes, set it aside.",
    ],
    examples: [
      {
        prompt:
          "A note says the lobby clock is fast, staff must use the hall time clock, and visitors who ask should be told the difference.",
        steps: [
          "Topic: clocks in the building.",
          "Claim that covers every sentence: the hall clock is the one to trust, and people who ask should hear that.",
          "The visitor sentence applies the claim. It is not a second main idea.",
        ],
        answer: "Use the hall clock as the official time, and say so when asked.",
      },
    ],
    mistakes: [
      "Picking the first sentence because it came first.",
      "Choosing a statement you agree with that the passage does not say.",
    ],
    practiceIds: ["reading-q01", "reading-q09", "reading-q18"],
    order: 1,
  },
  {
    id: "reading-supporting",
    moduleId: "reading",
    topic: "Supporting details",
    title: "The detail that holds the claim up",
    objectives: [
      "Point to the sentence that makes an instruction necessary.",
      "Leave aside a true detail that supports a different point.",
    ],
    explanation:
      "A supporting detail is evidence aimed at one claim. Ask which sentence would still matter if the claim were challenged. Technique: underline the claim, then ask \"why should I believe or obey this?\" The answer that names the reason in the passage is the support. A detail can be true and still support a different sentence.",
    rules: [
      "Match the detail to the claim in the question, not to the passage in general.",
      "A date, a name, or a place is support only when it answers the why or the how.",
      "If removing the detail leaves the claim untouched, it is not the support.",
    ],
    examples: [
      {
        prompt:
          "Claim: stay with the microwave. Detail A: it was replaced on Monday. Detail B: a burnt smell set off the alarm.",
        steps: [
          "Ask why someone must stay in the room.",
          "Monday's replacement does not answer that.",
          "The alarm sentence does.",
        ],
        answer: "The burnt smell that set off the alarm is the supporting detail.",
      },
    ],
    mistakes: [
      "Choosing the most recent fact instead of the fact that explains the claim.",
      "Treating every true sentence as support for every question.",
    ],
    practiceIds: ["reading-q03", "reading-q12"],
    order: 2,
  },
  {
    id: "reading-specific",
    moduleId: "reading",
    topic: "Specific information",
    title: "The fact the passage already wrote",
    objectives: [
      "Answer with a time, number, or name that appears in the passage.",
      "Refuse a close number that belongs to a different sentence.",
    ],
    explanation:
      "Specific information is already on the page. You do not improve it or round it. Technique: turn the question into a finger-point. Find the noun the question asks about, then read only the sentence that contains it. If your choice needs a sentence the passage does not have, it is not specific information.",
    rules: [
      "Copy the relationship the sentence states: before, after, only, not.",
      "Check units. Twelve fields is not twelve days.",
      "A heading or a familiar workplace habit is not a sentence in the passage.",
    ],
    examples: [
      {
        prompt: "The closet opens from 8:15 to 8:45 on weekday mornings. When does it open?",
        steps: [
          "The question asks for hours, so ignore the clipboard sentence.",
          "Read the clock times as a pair.",
          "Weekday morning is part of the fact, not a decoration.",
        ],
        answer: "From 8:15 to 8:45 on weekday mornings.",
      },
    ],
    mistakes: [
      "Borrowing a number from a nearby sentence.",
      "Answering with what the office usually does instead of what this notice says.",
    ],
    practiceIds: ["reading-q02", "reading-q10", "reading-q15", "reading-q23"],
    order: 3,
  },
  {
    id: "reading-inferences",
    moduleId: "reading",
    topic: "Logical inferences",
    title: "The step the sentences allow",
    objectives: [
      "Take one step that two sentences, read together, require.",
      "Stop before a guess about motives the passage never mentions.",
    ],
    explanation:
      "An inference is a conclusion the words support without stating it in one sentence. It is not a hunch. Technique: write the two sentences you are joining, then write the step between them. If the step contradicts a later sentence, drop it. If the step needs facts from outside the passage, drop it.",
    rules: [
      "Join a cause already given to the limit already given.",
      "A canceled exception stays canceled until the passage restores it.",
      "Prefer the narrow step. \"Some\" is safer than \"every\" when the text says some.",
    ],
    examples: [
      {
        prompt:
          "The shuttle runs from 7 a.m. to 9 a.m. only. A towed driver starts work at 11 a.m.",
        steps: [
          "List the shuttle window: 7 to 9.",
          "Place 11 a.m. outside that window.",
          "Do not invent a later shuttle the notice does not offer.",
        ],
        answer: "That driver cannot count on the published shuttle.",
      },
    ],
    mistakes: [
      "Calling a restatement an inference, or calling a new plot an inference.",
      "Ignoring a sentence that limits the time, the place, or the people.",
    ],
    practiceIds: ["reading-q11", "reading-q13", "reading-q19"],
    order: 4,
  },
  {
    id: "reading-assumptions",
    moduleId: "reading",
    topic: "Assumptions",
    title: "The premise the instruction needs",
    objectives: [
      "Name the unstated premise that makes an instruction worth writing.",
      "Discard a premise that fights a sentence already on the page.",
    ],
    explanation:
      "An assumption is something the writer counts on without spelling it out. The instruction would be pointless if the assumption were false. Technique: cover the instruction and ask what must already be true for a careful writer to bother. Then check that your answer is not already a direct statement, and that no sentence contradicts it.",
    rules: [
      "Look for a backup, a shuttle, or a warning that implies the duty continues.",
      "Do not upgrade \"some\" into \"every.\"",
      "If the passage states the idea outright, it is a detail, not an assumption.",
    ],
    examples: [
      {
        prompt: "Leads who are out should name a backup before they leave.",
        steps: [
          "The sentence is useful only if the log can still be due during the absence.",
          "The passage does not say the absence cancels the due date.",
          "The premise is that someone else must be ready to cover a complete log.",
        ],
        answer: "A complete log may still be due while the lead is away.",
      },
    ],
    mistakes: [
      "Picking a fact the passage already states and calling it an assumption.",
      "Choosing a premise that the next sentence denies.",
    ],
    practiceIds: ["reading-q14", "reading-q17"],
    order: 5,
  },
  {
    id: "reading-conclusions",
    moduleId: "reading",
    topic: "Conclusions",
    title: "The ending the evidence earns",
    objectives: [
      "Choose the conclusion that follows from the stated result.",
      "Refuse a harsher outcome the passage expressly does not draw.",
    ],
    explanation:
      "A best conclusion is the result the passage has already paid for with evidence. Words such as so, therefore, and does not are the hinges. Technique: restate the evidence in a short chain, then ask which choice is the last link. A conclusion that adds a penalty, a promise, or a cause the passage withholds is too far.",
    rules: [
      "Stay inside the consequence the passage names.",
      "A missed deadline keeps the earlier state unless the passage says otherwise.",
      "If the author says she did not draw a harsher conclusion, do not draw it for her.",
    ],
    examples: [
      {
        prompt:
          "Both people must sign by Thursday noon. A late swap stays on the original schedule. The form is signed at 2 p.m.",
        steps: [
          "2 p.m. is after noon, so the deadline is missed.",
          "The notice tells you the result of a miss.",
          "The Saturday names stay as they were.",
        ],
        answer: "The shift does not move.",
      },
    ],
    mistakes: [
      "Inventing a punishment because it sounds like workplace discipline.",
      "Stopping at a true detail and calling that detail the conclusion.",
    ],
    practiceIds: ["reading-q06", "reading-q16", "reading-q25"],
    order: 6,
  },
  {
    id: "reading-context",
    moduleId: "reading",
    topic: "Context clues",
    title: "The meaning the nearby words fix",
    objectives: [
      "Define an unfamiliar word from the sentence around it.",
      "Reject a dictionary meaning that does not fit this sentence.",
    ],
    explanation:
      "Context clues are the words before and after an unknown word: contrast, example, cause, or a following action. Technique: swap your guessed meaning into the sentence and read it aloud. If the next action becomes nonsense, the guess is wrong. A word you know from another job still has to fit this passage.",
    rules: [
      "Use the phrase on the same line before you reach for a second meaning.",
      "A contrast word such as not points at the rejected meaning.",
      "The action that follows the word is part of the definition.",
    ],
    examples: [
      {
        prompt:
          "A badge left in a pocket is logged as missing, and the host replaces it.",
        steps: [
          "The badge is already out of the room, so logged cannot mean locked in the closet.",
          "\"As missing\" names the status being recorded.",
          "Replacement is what follows a record of a missing badge.",
        ],
        answer: "Logged means written into the record as not returned.",
      },
    ],
    mistakes: [
      "Using a familiar meaning that the sentence cannot hold.",
      "Skipping the clause that starts with not.",
    ],
    practiceIds: ["reading-q08", "reading-q22"],
    order: 7,
  },
  {
    id: "reading-purpose",
    moduleId: "reading",
    topic: "Author purpose and tone",
    title: "What the writing is trying to do",
    objectives: [
      "Name the purpose: to direct, to record, to request, or to evaluate.",
      "Match tone to the verbs the author gives the reader.",
    ],
    explanation:
      "Purpose is the job of the whole passage. Tone is the manner: direct, cautious, irritated, warm. Technique: list the verbs aimed at the reader, such as tell, leave, return, or do not debate. Those verbs reveal both purpose and tone. One vivid story inside the passage is usually an example, not the purpose.",
    rules: [
      "If most sentences tell someone what to do, the purpose is to instruct.",
      "Do not promote an anecdote into the purpose.",
      "A sentence that sets opinions aside is a clue that the tone is procedural.",
    ],
    examples: [
      {
        prompt:
          "Clerks are asked to read the posted hours aloud rather than debate the old schedule.",
        steps: [
          "The verb aimed at staff is read aloud.",
          "Debate is refused.",
          "The purpose is direction, and the tone is plain rather than mocking.",
        ],
        answer: "The passage directs clerks to state the posted hours.",
      },
    ],
    mistakes: [
      "Choosing praise or blame because a person is mentioned.",
      "Hearing sarcasm when the verbs are ordinary instructions.",
    ],
    practiceIds: ["reading-q20", "reading-q24"],
    order: 8,
  },
  {
    id: "reading-fact-opinion",
    moduleId: "reading",
    topic: "Fact vs opinion",
    title: "What can be checked, and what is a judgment",
    objectives: [
      "Mark a statement that a record, a clock, or a vote can settle.",
      "Mark a judgment word as opinion even when a supervisor wrote it.",
    ],
    explanation:
      "A fact is a claim the passage offers as checkable: a date, a count, a rule that either is posted or is not. An opinion evaluates: useful, safer, better, unfair. Technique: circle judgment words. If a choice adds a judgment the passage never uses, it is not a fact in the passage. A supervisor's sentence can contain both, and you have to split them.",
    rules: [
      "Dates, vote results, and posted rules are facts when stated as such.",
      "Words such as useful, safer, and better signal opinion.",
      "Do not treat an unstated comparison as if the author made it.",
    ],
    examples: [
      {
        prompt:
          "The grant ended in February. The supervisor wrote that the later hour had been useful.",
        steps: [
          "February is a date. That clause is a fact.",
          "Useful evaluates the hour. That clause is an opinion.",
          "Both can sit in one passage. The question asks you to sort them.",
        ],
        answer: "\"The later hour had been useful\" is the opinion.",
      },
    ],
    mistakes: [
      "Calling every sentence in a memo a fact because a memo sounds official.",
      "Adding \"safer\" or \"better\" when the passage only reports an event.",
    ],
    practiceIds: ["reading-q04", "reading-q21"],
    order: 9,
  },
  {
    id: "reading-workplace",
    moduleId: "reading",
    topic: "Workplace passages",
    title: "Action, deadline, and what does not change",
    objectives: [
      "Pull the required action and its deadline out of a notice.",
      "Notice the sentence that says what the notice does not change.",
    ],
    explanation:
      "Workplace passages in this desk are fictional notices, logs, and drill instructions for practice. They are not official examination items. Technique: mark three things before you answer. First, the action the reader must take. Second, the deadline or limit. Third, the consequence, including any sentence that says overtime, visitor parking, or another rule is untouched. A color, a name, or a story is secondary unless the question asks about it.",
    rules: [
      "Both, only, and not are the words that change the action.",
      "A deadline missed keeps the original state when the notice says so.",
      "Apply the same limit to every group the notice includes with \"the same rule.\"",
    ],
    examples: [
      {
        prompt:
          "Both people sign by Thursday noon, or the swap stays on the original schedule. Overtime is not created.",
        steps: [
          "Action: both signatures.",
          "Deadline: Thursday noon.",
          "Consequence: the old schedule stands, and overtime is not added.",
        ],
        answer: "Two signatures by noon move the shift. A later form does not, and pay does not change.",
      },
    ],
    mistakes: [
      "Letting one group escape a rule the notice says they share.",
      "Adding a benefit, such as overtime, because swaps sometimes pay overtime in real life.",
    ],
    practiceIds: ["reading-q05", "reading-q07"],
    order: 10,
  },
]

export const reading: Module = {
  id: "reading",
  title: "Reading comprehension",
  blurb:
    "Main idea, detail, and inference on fictional workplace notices. Personal practice, not an official examination.",
  topics: [
    "Main idea",
    "Supporting details",
    "Specific information",
    "Logical inferences",
    "Assumptions",
    "Conclusions",
    "Context clues",
    "Author purpose and tone",
    "Fact vs opinion",
    "Workplace passages",
  ],
  lessons,
  questions,
  passages,
}
