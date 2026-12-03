import type { Difficulty, Lesson, Question } from "@/lib/types"

type Letter = "a" | "b" | "c" | "d"

type ScenarioDraft = {
  id: string
  topic: string
  difficulty: Difficulty
  prompt: string
  choices: [string, string, string, string]
  correct: Letter
  reasons: Record<Letter, string>
}

const letters: Letter[] = ["a", "b", "c", "d"]

function scenario(draft: ScenarioDraft): Question {
  const best = `The stronger response is ${draft.correct.toUpperCase()}. ${draft.reasons[draft.correct]}`
  const weaker = letters
    .filter((letter) => letter !== draft.correct)
    .map((letter) => `${letter.toUpperCase()} is weaker. ${draft.reasons[letter]}`)
    .join(" ")
  return {
    id: draft.id,
    moduleId: "management",
    topic: draft.topic,
    difficulty: draft.difficulty,
    kind: "scenario",
    prompt: draft.prompt,
    choices: letters.map((id, index) => ({
      id,
      text: draft.choices[index],
    })),
    correctChoiceId: draft.correct,
    explanation: `${best} ${weaker} Personal practice only. This is not an official answer key.`,
    hint: "Which reply could you repeat for the next employee with the same facts?",
  }
}

export const managementQuestions: Question[] = [
  scenario({
    id: "management-q01",
    topic: "leadership",
    difficulty: "beginner",
    prompt:
      "You post a new public-counter schedule. Two senior clerks say the old rotation was fine and tell the others to ignore the change. What do you do?",
    choices: [
      "Let the senior clerks keep the old rotation so the room stays quiet.",
      "Tell the team the reason for the change, hear one round of concerns, keep the posted schedule, and name a date to review it.",
      "Threaten write-ups in the group chat before anyone has missed a shift.",
      "Cancel the schedule and wait until every clerk agrees.",
    ],
    correct: "b",
    reasons: {
      a: "Letting seniors veto a posted schedule teaches the crew that rank outruns the rule.",
      b: "You give the reason, listen once, hold the decision, and set a review. That is leadership the rest of the staff can see.",
      c: "A public threat before a missed shift skips coaching and makes the rule feel personal.",
      d: "Waiting for unanimous consent hands the schedule to the loudest people.",
    },
  }),
  scenario({
    id: "management-q02",
    topic: "leadership",
    difficulty: "intermediate",
    prompt:
      "During a shift briefing, your strongest clerk mocks a new hire's mistake in front of the crew. The new hire goes quiet. What do you do?",
    choices: [
      "Laugh it off so the strong clerk stays motivated.",
      "Stop the remark, speak to the clerk in private, restate the respect rule, and tell the new hire what the standard actually is.",
      "Email the whole office about the mockery without talking to either person.",
      "Move the new hire to another unit the same day and say nothing.",
    ],
    correct: "b",
    reasons: {
      a: "Joining the joke tells the crew that skill excuses humiliation.",
      b: "You stop the harm, correct the person who did it, and give the new hire the standard in private.",
      c: "A blast email spreads the story before you have heard both people.",
      d: "Moving the new hire punishes the person who was mocked and hides the conduct.",
    },
  }),
  scenario({
    id: "management-q03",
    topic: "decision-making",
    difficulty: "beginner",
    prompt:
      "A resident reports a loose stair rail at the public clinic. At the same moment a coworker asks you to approve a routine supply order. What do you do?",
    choices: [
      "Finish the supply order first because it is already on your desk.",
      "Secure the rail or get it blocked, tell the resident what you did, then return to the supply order and say when it will be signed.",
      "Ask the resident to file a form and ignore both tasks until tomorrow.",
      "Approve the order and tell the resident the rail is not your unit.",
    ],
    correct: "b",
    reasons: {
      a: "A routine order does not outrank a safety hazard a resident is standing next to.",
      b: "You take the harm first, close the loop with the resident, and give the other task a time.",
      c: "A form with no action leaves the hazard in place.",
      d: "Sending the resident away without a handoff drops a safety report.",
    },
  }),
  scenario({
    id: "management-q04",
    topic: "decision-making",
    difficulty: "intermediate",
    prompt:
      "An employee asks to take tomorrow off. The leave balance on your screen looks short, but the employee says payroll posted a correction this morning that you cannot see yet. What do you do?",
    choices: [
      "Deny the leave now so nobody thinks you play favorites.",
      "Ask payroll to confirm the correction by a set time, tell the employee you will decide when that record arrives, and do not invent a balance.",
      "Approve the leave because the employee has never lied to you.",
      "Tell the team to vote on whether the leave is fair.",
    ],
    correct: "b",
    reasons: {
      a: "A denial on an incomplete balance may be wrong and is hard to undo cleanly.",
      b: "You name the missing fact, set a time, and refuse to decide on a guess.",
      c: "Personal trust is not a leave balance.",
      d: "Coworkers do not own another person's leave record.",
    },
  }),
  scenario({
    id: "management-q05",
    topic: "delegation",
    difficulty: "beginner",
    prompt:
      "A monthly inspection summary is due Friday. Only you have written it before. A competent clerk can draft. What do you do?",
    choices: [
      "Keep the whole summary because teaching takes longer.",
      "Give the clerk the template, the sources, the Friday noon draft deadline, and a Thursday check-in. You keep the final sign-off.",
      "Tell the clerk to handle it and do not look at it until the director asks.",
      "Split the summary across five people with no owner.",
    ],
    correct: "b",
    reasons: {
      a: "Hoarding the task keeps the unit dependent on you.",
      b: "The clerk gets the method, the deadline, and a check. You still own the signature.",
      c: "Handing it off with no review abandons the product you still sign.",
      d: "Five owners and no draft deadline means nobody finishes it.",
    },
  }),
  scenario({
    id: "management-q06",
    topic: "delegation",
    difficulty: "intermediate",
    prompt:
      "The clerk you asked to draft the inspection summary says the shared drive folder is locked. The draft is due tomorrow. What do you do?",
    choices: [
      "Take the summary back and stop assigning this clerk.",
      "Open the folder or get access restored, leave the draft with the clerk, and reset the check-in.",
      "Tell the clerk to guess the numbers from memory.",
      "Write the clerk up for missing a deadline that the lock caused.",
    ],
    correct: "b",
    reasons: {
      a: "Pulling the task back teaches the clerk that the first obstacle ends the assignment.",
      b: "You remove the block you can remove and keep the work with the person you assigned.",
      c: "Invented numbers create a false public record.",
      d: "Discipline for a locked folder punishes a barrier the clerk did not control.",
    },
  }),
  scenario({
    id: "management-q07",
    topic: "conflict resolution",
    difficulty: "beginner",
    prompt:
      "Two permit clerks argue every morning over who opens the front window. Residents are waiting while they argue. What do you do?",
    choices: [
      "Let them settle it. They are adults.",
      "Separate them from the counter, restate that the window opens at the posted time, set a written rotation, and check it for a week.",
      "Give the window to whoever complains louder.",
      "Close the window until they apologize to you.",
    ],
    correct: "b",
    reasons: {
      a: "Leaving the argument at the counter makes residents wait on a staff dispute.",
      b: "You stop the public fight, apply one rule, write the rotation, and follow up.",
      c: "Volume is not a fair way to assign a window.",
      d: "Closing the window punishes residents for a staff conflict.",
    },
  }),
  scenario({
    id: "management-q08",
    topic: "conflict resolution",
    difficulty: "advanced",
    prompt:
      "A clerk says you give the easy site visits to your former teammate. You have not compared the last month's log. What do you do?",
    choices: [
      "Deny it immediately. You know you are fair.",
      "Pull the visit log, show the clerk the count, and change the assignment list if the numbers are skewed.",
      "Tell the clerk to stop making accusations or transfer.",
      "Ask the former teammate to tell the clerk you are fair.",
    ],
    correct: "b",
    reasons: {
      a: "A denial before you look at the log does not answer the charge.",
      b: "You test the claim against the record and correct the list if the record supports it.",
      c: "A threat ends the conversation and may hide a real skew.",
      d: "A character witness is not the assignment log.",
    },
  }),
  scenario({
    id: "management-q09",
    topic: "employee discipline",
    difficulty: "intermediate",
    prompt:
      "An employee was late three times this month. You already gave a private oral warning. The unit rule says the next step is a written warning. They are late again. What do you do?",
    choices: [
      "Skip the writing because they do good work.",
      "Meet in private, cite the warning and the rule, issue the written warning, and state the next step if it happens again.",
      "Announce the lateness at the staff meeting as a lesson.",
      "Send them home for the week with no note in the file.",
    ],
    correct: "b",
    reasons: {
      a: "Skipping the written step after you promised it makes the rule optional for good workers.",
      b: "You follow the step you already named, in private, and say what comes next.",
      c: "A public scolding adds shame and is not the written step in the rule.",
      d: "A week off with no record is a new penalty you invented.",
    },
  }),
  scenario({
    id: "management-q10",
    topic: "employee discipline",
    difficulty: "beginner",
    prompt:
      "A new clerk uses a personal phone at the counter once. The posted rule says phones stay off the counter. There is no prior warning. What do you do?",
    choices: [
      "Start a formal case the same hour.",
      "Speak in private, name the posted rule, and tell them the next time is a warning you will write down.",
      "Ignore it. Everyone uses a phone.",
      "Take the phone and lock it in your desk.",
    ],
    correct: "b",
    reasons: {
      a: "A formal case for one first lapse jumps past the coaching the rule expects.",
      b: "You correct the first lapse in private and say what the next step is.",
      c: "Ignoring a posted rule tells the counter the sign is decoration.",
      d: "Seizing property is not the rule you posted.",
    },
  }),
  scenario({
    id: "management-q11",
    topic: "performance management",
    difficulty: "beginner",
    prompt:
      "It is time for a quarterly check-in. The employee's file has compliments but no examples of missed deadlines you remember. What do you do?",
    choices: [
      "Say they are doing fine and end the meeting in two minutes.",
      "Use two dated examples of the work, name one improvement, and set a date to look at that one thing again.",
      "Read a generic score with no examples so the form is complete.",
      "Compare them out loud to the best clerk on the team.",
    ],
    correct: "b",
    reasons: {
      a: "A two-minute compliment does not give the employee a standard to keep.",
      b: "Dated examples plus one next step make the review something they can use.",
      c: "A score with no example cannot be explained later.",
      d: "Ranking them against a coworker makes the review a contest, not a standard.",
    },
  }),
  scenario({
    id: "management-q12",
    topic: "performance management",
    difficulty: "intermediate",
    prompt:
      "Last month you and an employee agreed they would answer permit email within two business days. This week four emails sat for six days. What do you do?",
    choices: [
      "Drop the agreement. They improved last month.",
      "Meet, compare the four emails to the two-day standard, ask what blocked them, and reset the check date.",
      "Reassign all email forever with no conversation.",
      "Mark them as failing the year on this week alone.",
    ],
    correct: "b",
    reasons: {
      a: "Dropping the standard after one good month teaches that the agreement expired.",
      b: "You use the examples you have, ask for the cause, and put the same standard back on a date.",
      c: "Silent reassignment removes the work and the feedback.",
      d: "A yearly fail on one week skips the plan you already set.",
    },
  }),
  scenario({
    id: "management-q13",
    topic: "communication",
    difficulty: "beginner",
    prompt:
      "A fee schedule changes tomorrow morning. Front-line staff still quote the old fee. What do you do?",
    choices: [
      "Assume they will read the intranet.",
      "Tell them today in person and in a short note: what changes, when it starts, and who answers questions before the doors open.",
      "Wait until a resident is overcharged, then correct the staff.",
      "Post the change only on your office door.",
    ],
    correct: "b",
    reasons: {
      a: "An unread intranet page leaves the counter quoting the wrong fee.",
      b: "Two channels, a start time, and a person to ask give the staff a usable message.",
      c: "Waiting for an overcharge uses a resident as the messenger.",
      d: "A door note does not reach the people at the window.",
    },
  }),
  scenario({
    id: "management-q14",
    topic: "communication",
    difficulty: "intermediate",
    prompt:
      "A resident raises their voice at the counter because a permit was denied. A line is forming. What do you do?",
    choices: [
      "Match their volume so the line knows you are in charge.",
      "Lower your voice, restate what they want, give the denial reason and the appeal step, and move the talk off the open counter if it stays heated.",
      "Walk away and let the clerk absorb it.",
      "Promise to overturn the denial so the line moves.",
    ],
    correct: "b",
    reasons: {
      a: "Matching volume escalates a public argument.",
      b: "You show you heard them, give the rule and the next step, and protect the line if the talk stays hot.",
      c: "Leaving the clerk alone dodges a scene you are there to handle.",
      d: "A promise you cannot keep trades a quiet line for a false decision.",
    },
  }),
  scenario({
    id: "management-q15",
    topic: "accountability",
    difficulty: "beginner",
    prompt:
      "A report went out late. You told the employee to send it soon and never gave a day or a recipient. They thought Friday was fine. The director wanted Wednesday. What do you do?",
    choices: [
      "Write the employee up for missing Wednesday.",
      "Tell the director the deadline was yours to set, give the employee a dated instruction, and confirm they can meet it.",
      "Say nothing and hope the director forgets.",
      "Blame the employee in the director's reply.",
    ],
    correct: "b",
    reasons: {
      a: "Discipline for a deadline you never stated punishes a vague order.",
      b: "You own the missing date, then make the next instruction specific.",
      c: "Silence leaves the director with a late report and no correction.",
      d: "Blaming the employee hides the instruction you failed to give.",
    },
  }),
  scenario({
    id: "management-q16",
    topic: "accountability",
    difficulty: "advanced",
    prompt:
      "Your unit sent a resident the wrong hearing date. You approved the letter. The director asks what happened. What do you do?",
    choices: [
      "Name the clerk who typed it and stop there.",
      "State the wrong date, say you approved it, describe the correction sent to the resident, and name the check you added.",
      "Tell the director the resident must have misread a correct letter.",
      "Wait to see if the resident complains.",
    ],
    correct: "b",
    reasons: {
      a: "Pointing only at the typist drops the approval that was yours.",
      b: "You give the fact, your part, the fix for the resident, and the new check.",
      c: "A false misread protects you and leaves the resident with the wrong day.",
      d: "Waiting makes the resident carry an error you already know about.",
    },
  }),
  scenario({
    id: "management-q17",
    topic: "ethical decision-making",
    difficulty: "intermediate",
    prompt:
      "A vendor bidding on a city contract offers you lunch while the bids are open. The gift rule says you decline anything from a bidder during evaluation. What do you do?",
    choices: [
      "Accept the lunch. Everyone in the field does it.",
      "Decline, write down the offer, and tell the ethics contact your office already uses.",
      "Accept and recuse yourself quietly with no note.",
      "Ask the vendor to buy lunch for the whole panel instead.",
    ],
    correct: "b",
    reasons: {
      a: "Custom does not cancel a written gift rule.",
      b: "You refuse the gift and put the offer where the rule says it goes.",
      c: "A quiet recusal hides the offer and still took the meal.",
      d: "Spreading the gift does not make it allowed.",
    },
  }),
  scenario({
    id: "management-q18",
    topic: "ethical decision-making",
    difficulty: "beginner",
    prompt:
      "A friend asks you to move their cousin's housing application ahead of the dated queue. You control the queue. What do you do?",
    choices: [
      "Move it. One file will not show.",
      "Refuse, explain the dated queue, and tell them the public way to check status.",
      "Move it if the cousin calls you personally.",
      "Leave it in place but hint at what the file is missing so they can tailor the story.",
    ],
    correct: "b",
    reasons: {
      a: "A hidden bump is a private rule for your friends.",
      b: "You keep the queue and point to the process any applicant can use.",
      c: "A personal call is not a place in line.",
      d: "Coaching one file with inside detail is still an advantage.",
    },
  }),
  scenario({
    id: "management-q19",
    topic: "problem-solving",
    difficulty: "beginner",
    prompt:
      "Residents have complained for three weeks that the same form bounces back for a missing line the form does not label. Clerks keep retyping it. What do you do?",
    choices: [
      "Tell clerks to try harder on each form.",
      "Find the unlabeled line, fix the form or the instruction, and tell the counter what changed.",
      "Close the form type until next year.",
      "Answer each complaint with a new apology and the same form.",
    ],
    correct: "b",
    reasons: {
      a: "Trying harder does not label a line the form hides.",
      b: "You treat the repeat as one cause, fix that cause, and tell the people who use it.",
      c: "Closing the service punishes residents for a form defect.",
      d: "Repeat apologies with no change leave the bounce in place.",
    },
  }),
  scenario({
    id: "management-q20",
    topic: "problem-solving",
    difficulty: "advanced",
    prompt:
      "A clerk says the new scanner loses pages. The scanner log shows no errors. Two residents say a page was missing. What do you do?",
    choices: [
      "Trust the log and tell the residents they are wrong.",
      "Compare the log, the paper originals, and the two files before you decide the scanner is fine or not.",
      "Throw out the scanner today because two people are upset.",
      "Average the stories and call it a training issue with no look at a file.",
    ],
    correct: "b",
    reasons: {
      a: "A clean log does not erase two missing pages you have not opened.",
      b: "You check the record, the paper, and the files, then decide.",
      c: "Replacing the machine before you look wastes the check that would explain the gap.",
      d: "Averaging stories skips the documents that can settle it.",
    },
  }),
  scenario({
    id: "management-q21",
    topic: "workplace professionalism",
    difficulty: "beginner",
    prompt:
      "An employee posts a joke about a coworker's accent in the team chat during work. Others add emojis. What do you do?",
    choices: [
      "Leave it. Chat is not a meeting.",
      "Stop the thread, say the joke is not acceptable at work, and talk with the poster in private about the rule.",
      "Reply with a harsher joke so they see how it feels.",
      "Delete the chat log and pretend you never saw it.",
    ],
    correct: "b",
    reasons: {
      a: "A work chat is still the workplace.",
      b: "You stop the public joke and deal with the person who started it.",
      c: "A harsher joke models the same conduct.",
      d: "Deleting the log hides the fact you may need if it continues.",
    },
  }),
  scenario({
    id: "management-q22",
    topic: "workplace professionalism",
    difficulty: "intermediate",
    prompt:
      "You snap at a clerk in front of a resident because you are behind. The instruction you gave was fair. The tone was not. What do you do?",
    choices: [
      "Keep going. The instruction was correct.",
      "Apologize for the tone, repeat the instruction calmly, and do it away from the resident if the talk is not over.",
      "Tell the clerk they are too sensitive.",
      "Apologize only if the clerk files a complaint.",
    ],
    correct: "b",
    reasons: {
      a: "A correct instruction does not excuse a public snap.",
      b: "You own the tone, keep the work clear, and move the rest off the public floor.",
      c: "Calling them sensitive blames them for your delivery.",
      d: "Waiting for a complaint makes the resident the only witness who heard it.",
    },
  }),
  scenario({
    id: "management-q23",
    topic: "team management",
    difficulty: "beginner",
    prompt:
      "A new hire started Monday. The daily briefing notes still go to the old distribution list. They have missed two briefings. What do you do?",
    choices: [
      "Assume they will catch up by listening at lunch.",
      "Add them to the note list, pair them with a clerk for the week, and ask Friday whether the notes arrived.",
      "Stop sending notes to anyone so the new hire is not singled out.",
      "Wait until they complain.",
    ],
    correct: "b",
    reasons: {
      a: "Lunch rumors are not the briefing.",
      b: "You put them on the same list as everyone else and check that it worked.",
      c: "Ending the notes hides the gap by lowering the whole team.",
      d: "Waiting leaves them out until they have the courage to say so.",
    },
  }),
  scenario({
    id: "management-q24",
    topic: "team management",
    difficulty: "intermediate",
    prompt:
      "The same clerk has closed the office every night for a month because they live nearby. Others leave at the posted end of shift. The clerk has not complained. What do you do?",
    choices: [
      "Keep the arrangement. It is efficient.",
      "Post a closing rotation, start it this week, and thank the clerk without making them the permanent closer.",
      "Ask the clerk in the group chat if they mind being the only closer.",
      "Pay them a personal cash bonus from your wallet.",
    ],
    correct: "b",
    reasons: {
      a: "Convenience for you is still an uneven duty.",
      b: "A posted rotation shares the close and keeps the thanks from becoming a permanent assignment.",
      c: "A public question pressures them to say they do not mind.",
      d: "Personal cash is not a staffing plan and may break a gift or pay rule.",
    },
  }),
  scenario({
    id: "management-q25",
    topic: "employee complaints",
    difficulty: "intermediate",
    prompt:
      "An employee says a coworker yelled at them in the file room yesterday. They ask you to fire the coworker today. You have not heard the other account. What do you do?",
    choices: [
      "Fire the coworker. The employee sounds sure.",
      "Listen, write the facts they give, tell them the complaint path, and speak with the coworker before you decide.",
      "Tell them to work it out and do not write anything.",
      "Move the complaining employee to the night shift to keep peace.",
    ],
    correct: "b",
    reasons: {
      a: "A firing on one account skips the other person and the process.",
      b: "You take the report, use the path, and hear the other account before a decision.",
      c: "Sending them back with no note drops a conduct report.",
      d: "Moving the person who reported treats the complaint as a scheduling problem.",
    },
  }),
  scenario({
    id: "management-q26",
    topic: "employee complaints",
    difficulty: "advanced",
    prompt:
      "You find an unsigned note saying a supervisor on another shift changes timesheets. You do not know who wrote it. What do you do?",
    choices: [
      "Read the note at the staff meeting and ask who is dishonest.",
      "Preserve the note, check the timesheets you can verify, and give the report to the channel your policy names.",
      "Throw it out. Anonymous notes are gossip.",
      "Question every employee until someone confesses.",
    ],
    correct: "b",
    reasons: {
      a: "A public accusation starts a rumor you cannot walk back.",
      b: "You keep the note, check what you can check, and use the reporting channel.",
      c: "Discarding it may bury a payroll problem.",
      d: "A confession hunt treats the whole shift as guilty.",
    },
  }),
  scenario({
    id: "management-q27",
    topic: "prioritization",
    difficulty: "intermediate",
    prompt:
      "Before noon you owe the director a one-page outage note. A resident is at the counter with a complete short form your clerk can finish. Your inbox has forty non-urgent messages. What do you do?",
    choices: [
      "Clear the inbox first so the number goes down.",
      "Leave the short form with the clerk, write the noon note, and block the inbox for after noon.",
      "Tell the director you will send the note next week because the inbox is full.",
      "Start all three at once and finish none before noon.",
    ],
    correct: "b",
    reasons: {
      a: "A full inbox is not the noon deadline.",
      b: "The counter is covered, the immovable task is the note, and the inbox gets a later block.",
      c: "Sliding a director deadline for unread mail misses the time that cannot move.",
      d: "Starting everything protects none of the deadlines.",
    },
  }),
  scenario({
    id: "management-q28",
    topic: "prioritization",
    difficulty: "beginner",
    prompt:
      "Today you have a safety checklist due at 10, a hiring panel at 1, and a newsletter that can go tomorrow. It is 9. What do you do?",
    choices: [
      "Write the newsletter while you feel fresh.",
      "Do the safety checklist first, confirm the panel packet, and schedule the newsletter for tomorrow.",
      "Skip the checklist. The panel is more visible.",
      "Ask the panel to wait until the newsletter is pretty.",
    ],
    correct: "b",
    reasons: {
      a: "Fresh energy on a task that can wait leaves the 10 o'clock safety list undone.",
      b: "You order the day by harm and clock time, then park the rest with a date.",
      c: "Visibility does not outrank a safety checklist that is due first.",
      d: "Holding a panel for a newsletter inverts the stakes.",
    },
  }),
  scenario({
    id: "management-q29",
    topic: "time management",
    difficulty: "beginner",
    prompt:
      "Your afternoons disappear into status meetings that have no decision. A case file is due at 4. What do you do?",
    choices: [
      "Attend every meeting and write the file at night.",
      "Decline or shorten the meeting that needs no decision, block time for the file, and tell your team you are offline until it is sent.",
      "Skip the file. Meetings are the job.",
      "Multitask the file on mute and hope the dates are right.",
    ],
    correct: "b",
    reasons: {
      a: "Night work hides a calendar problem and tires the next day.",
      b: "You protect the due file and say so, instead of sitting in a meeting with no decision.",
      c: "Meetings do not erase a file that is due.",
      d: "A muted draft is how dates get typed wrong.",
    },
  }),
  scenario({
    id: "management-q30",
    topic: "organizational responsibility",
    difficulty: "intermediate",
    prompt:
      "A sister unit asks your clerks to skip the shared intake form so their cases move faster. Your agency posted the form as required. What do you do?",
    choices: [
      "Skip the form for that unit. They are busy.",
      "Keep the form, tell the sister unit it is required, and escalate if they instruct your staff to skip it.",
      "Let each clerk decide case by case.",
      "Hide the skipped cases in a side spreadsheet.",
    ],
    correct: "b",
    reasons: {
      a: "A side deal with one unit rewrites a posted requirement.",
      b: "You hold the requirement, say so to the other unit, and escalate the pressure instead of absorbing it.",
      c: "Clerk-by-clerk choice means residents get different processes.",
      d: "A side spreadsheet hides work the agency said must be on the form.",
    },
  }),
]

const lessonCopy: Record<
  string,
  {
    title: string
    objectives: [string, string]
    explanation: string
    rules: [string, string, string]
    prompt: string
    steps: [string, string, string]
    answer: string
  }
> = {
  leadership: {
    title: "Hold the decision and say why",
    objectives: [
      "Tell people the reason before you repeat the order.",
      "Keep one standard when a strong employee tests it in public.",
    ],
    explanation:
      "Leadership here means the crew can see the same rule you see. You say why the decision exists, you listen once, and you do not hand the rule to the loudest person. Application note: at a public counter, stop a humiliation in the moment, then finish the correction in private so the lesson is the standard, not the shame.",
    rules: [
      "Give the reason in one or two sentences.",
      "Do not debate a posted decision all day.",
      "Correct public disrespect in the room, then in private.",
    ],
    prompt: "Seniors tell the crew to ignore a new schedule.",
    steps: [
      "Say why the schedule changed.",
      "Hear the concerns once.",
      "Keep the schedule and name a review date.",
    ],
    answer: "Hold the posted schedule and set a review.",
  },
  "decision-making": {
    title: "Decide from the fact that can hurt",
    objectives: [
      "Put safety and missing facts ahead of a tidy inbox.",
      "Say what you still need before you approve or deny.",
    ],
    explanation:
      "A decision is a choice with the facts you have and a clock. If someone can get hurt, that fact goes first. If a number is missing, you do not invent it. Application note: tell the person who is waiting what you will do and when the other task gets its turn.",
    rules: [
      "Name the harm before the habit.",
      "Ask for the missing record and set a time.",
      "Do not let reputation replace a balance or a log.",
    ],
    prompt: "A loose rail and a routine supply order arrive together.",
    steps: [
      "The rail can hurt someone today.",
      "The order can wait an hour.",
      "Tell both sides what happens next.",
    ],
    answer: "Secure the rail, then time the supply order.",
  },
  delegation: {
    title: "Give the work and keep the check",
    objectives: [
      "Hand off the method, the deadline, and the check-in.",
      "Remove a block without taking the task back.",
    ],
    explanation:
      "Delegation is not disappearing. You give a person the template, the source, and the day you will look. You still sign what your name goes on. Application note: if a folder is locked, open the folder. Do not punish the draft for a door you can unlock.",
    rules: [
      "Say the product, the deadline, and the check.",
      "Keep final approval when the unit owns the error.",
      "Clear obstacles that are yours to clear.",
    ],
    prompt: "Only you have written the monthly summary.",
    steps: [
      "Give the template and the sources.",
      "Set a draft time before the due time.",
      "Read it before you sign.",
    ],
    answer: "Assign the draft and keep the sign-off.",
  },
  "conflict resolution": {
    title: "Move the fight off the counter",
    objectives: [
      "Stop a staff argument that residents can hear.",
      "Use the log when someone says the assignments are unfair.",
    ],
    explanation:
      "Conflict at work is about a task, a turn, or a record. You separate the people from the line, name the shared rule, and write the decision. Application note: if the charge is favoritism, open the log before you defend yourself.",
    rules: [
      "Do not make residents wait on a staff dispute.",
      "Write the rotation or the decision.",
      "Check a fairness claim against the record.",
    ],
    prompt: "Two clerks argue over who opens the window.",
    steps: [
      "Move them off the open counter.",
      "Restate the opening time.",
      "Post a rotation and check it.",
    ],
    answer: "Set a written rotation and follow up.",
  },
  "employee discipline": {
    title: "Use the step you already named",
    objectives: [
      "Match the response to the step in the rule.",
      "Do the hard conversation in private.",
    ],
    explanation:
      "Discipline is the next step you already told the person, not a new penalty you invent when you are annoyed. A first small lapse gets a private correction. A repeat after a warning gets the written step. Application note: do not perform the correction in a staff meeting.",
    rules: [
      "Start with the posted step, not your mood.",
      "Say what already happened and what happens next.",
      "Keep the conversation private.",
    ],
    prompt: "Someone is late again after an oral warning.",
    steps: [
      "The rule's next step is a written warning.",
      "Meet in private.",
      "State the next step if it repeats.",
    ],
    answer: "Issue the written warning you already described.",
  },
  "performance management": {
    title: "Use an example and a date",
    objectives: [
      "Tie feedback to work the employee can picture.",
      "Return to an agreement when the work slips.",
    ],
    explanation:
      "A performance talk needs an example with a date and one next step. Vague praise and vague scores do not tell anyone what to repeat. Application note: if you agreed on a two-day reply and the replies are late, bring those messages back. Do not pretend the agreement ended.",
    rules: [
      "Use dated examples.",
      "Pick one change, not a speech.",
      "Set the day you will look again.",
    ],
    prompt: "Emails missed a two-day standard you both set.",
    steps: [
      "Show the four late emails.",
      "Ask what blocked them.",
      "Reset the check date.",
    ],
    answer: "Compare the work to the agreement and reset the date.",
  },
  communication: {
    title: "Say what changes and when",
    objectives: [
      "Give front-line staff a change before the public hears the old version.",
      "Stay specific when a resident is angry.",
    ],
    explanation:
      "Communication is a message someone can use tomorrow morning. Say what changes, when it starts, and who answers questions. Application note: with an angry resident, restate their request, give the rule, and give the next step. Do not trade a promise you cannot keep for a quieter line.",
    rules: [
      "Use two channels for a change that hits the counter.",
      "Restate what the person wants before you explain the rule.",
      "Do not invent an exception to end a scene.",
    ],
    prompt: "Fees change tomorrow and staff still quote the old number.",
    steps: [
      "Tell them today.",
      "Write the new fee and the start time.",
      "Name who answers questions.",
    ],
    answer: "Brief them in person and in a short note.",
  },
  accountability: {
    title: "Own the part that was yours",
    objectives: [
      "Admit a vague order before you blame the result.",
      "Report an error you approved, plus the fix.",
    ],
    explanation:
      "Accountability is naming your part without a speech. If you never set a date, the late work starts with you. If you signed a wrong date, you tell the director you signed it and what the resident received next. Application note: do not offer a coworker as the whole story when your approval was on the page.",
    rules: [
      "State the fact and your action.",
      "Fix the person who was affected.",
      "Add a check you will actually use.",
    ],
    prompt: "You approved a letter with the wrong hearing date.",
    steps: [
      "Say the date was wrong.",
      "Say you approved it.",
      "Say how the resident was corrected.",
    ],
    answer: "Report your approval and the correction.",
  },
  "ethical decision-making": {
    title: "Keep the public rule when it costs you",
    objectives: [
      "Decline a gift the rule already forbids.",
      "Refuse a private shortcut through a public queue.",
    ],
    explanation:
      "An ethical choice at work is usually a rule you wish did not apply to a friend or a free lunch. You follow the rule and you record the pressure. Application note: moving one application because you know the family is the same kind of private rule as taking the vendor's lunch.",
    rules: [
      "If the rule says decline, decline.",
      "Write down the offer or the request.",
      "Point friends to the process any resident can use.",
    ],
    prompt: "A bidder offers lunch during the evaluation.",
    steps: [
      "The gift rule covers bidders.",
      "Say no.",
      "Tell the ethics contact.",
    ],
    answer: "Decline and report the offer.",
  },
  "problem-solving": {
    title: "Fix the repeat, then check the record",
    objectives: [
      "Treat three of the same complaint as one cause.",
      "Look at the file before you side with the log or the story.",
    ],
    explanation:
      "Problem-solving starts when the same snag returns. Find the shared cause and change the form, the step, or the tool. Application note: a clean machine log and two missing pages can both be true until you open the files. Do not pick the louder version.",
    rules: [
      "Count repeats before you coach harder.",
      "Change the thing that causes the bounce.",
      "Compare the record to the paper.",
    ],
    prompt: "The same form bounces for an unlabeled line.",
    steps: [
      "The line is the cause.",
      "Label it or rewrite the instruction.",
      "Tell the counter.",
    ],
    answer: "Fix the form and announce the change.",
  },
  "workplace professionalism": {
    title: "The workplace includes the chat",
    objectives: [
      "Stop a joke that targets a coworker.",
      "Repair your own tone when the instruction was fine and the delivery was not.",
    ],
    explanation:
      "Professionalism is how the work sounds to the public and to the person next to you. A joke about an accent in a work chat is still work. A correct order snapped in front of a resident still needs an apology for the tone. Application note: apologize for the tone and keep the instruction. Do not wait for a complaint to admit what the resident heard.",
    rules: [
      "Stop the public slight.",
      "Correct the person in private after you stop it.",
      "Own a sharp tone the same day.",
    ],
    prompt: "You snap at a clerk in front of a resident.",
    steps: [
      "The instruction can stand.",
      "The tone does not.",
      "Apologize and move the rest off the floor.",
    ],
    answer: "Apologize for the tone and repeat the instruction calmly.",
  },
  "team management": {
    title: "Put everyone on the same list",
    objectives: [
      "Give a new hire the same notes the team gets.",
      "Share a duty that quietly landed on one person.",
    ],
    explanation:
      "A team is the list of who gets the briefing and who closes. If a name is missing, add it and check. If one person always closes because it is easy, post a rotation. Application note: do not ask someone in the group chat whether they mind an unfair load. They will say they do not.",
    rules: [
      "Same notes for the new person as for the rest.",
      "Write rotations down.",
      "Thank extra work without making it permanent.",
    ],
    prompt: "One clerk closes every night.",
    steps: [
      "The duty is uneven.",
      "Post a rotation.",
      "Start it this week.",
    ],
    answer: "Rotate the close and thank the clerk.",
  },
  "employee complaints": {
    title: "Take the report, then hear the other side",
    objectives: [
      "Write down a conduct report before you decide.",
      "Send an unsigned allegation to the channel that can check it.",
    ],
    explanation:
      "A complaint is a report, not a verdict. You listen, you keep the facts, and you use the path your office already has. Application note: an unsigned note about timesheets is not gossip to toss and not a script to read at a meeting. Keep it and route it.",
    rules: [
      "Do not decide on one voice.",
      "Do not make the reporter move shifts to buy peace.",
      "Do not turn an anonymous note into a public hunt.",
    ],
    prompt: "An employee wants a coworker fired today for yelling.",
    steps: [
      "You have one account.",
      "Write what they say.",
      "Hear the coworker before any penalty.",
    ],
    answer: "Follow the complaint path and hear both accounts.",
  },
  prioritization: {
    title: "Order the day by the clock and the harm",
    objectives: [
      "Do the task that cannot move.",
      "Leave covered counter work with the person who covers it.",
    ],
    explanation:
      "Priorities are not the pile that feels busy. A noon note to a director outranks forty quiet emails. A safety list due at 10 outranks a newsletter that can wait. Application note: if a clerk can finish the short form, let them. You take the task only you can finish on time.",
    rules: [
      "Name the immovable time.",
      "Name who is already covering the counter.",
      "Park the rest with a later block.",
    ],
    prompt: "A noon note, a covered counter, and a full inbox.",
    steps: [
      "The note cannot slip.",
      "The clerk has the form.",
      "The inbox waits until after noon.",
    ],
    answer: "Write the note and schedule the inbox.",
  },
  "time management": {
    title: "Protect the hour the file needs",
    objectives: [
      "Leave a meeting that has no decision when a file is due.",
      "Tell the team when you are offline.",
    ],
    explanation:
      "Time management is a block on the calendar, not a promise to catch up at night. If the meeting will not decide anything and the file is due at 4, the file gets the hour. Application note: say you are offline until the file goes. A muted laptop in a meeting is how dates get wrong.",
    rules: [
      "Decline or shorten meetings with no decision.",
      "Block the due work.",
      "Do not hide the work in the evening by default.",
    ],
    prompt: "Status meetings eat the afternoon and a file is due at 4.",
    steps: [
      "The meeting has no decision.",
      "The file has a clock.",
      "Block the time and say so.",
    ],
    answer: "Shorten the meeting and block time for the file.",
  },
  "organizational responsibility": {
    title: "Keep the form the agency posted",
    objectives: [
      "Refuse a side deal that skips a required step.",
      "Escalate pressure instead of hiding the skipped work.",
    ],
    explanation:
      "Organizational responsibility means your unit follows the process the agency published, even when a sister unit is in a hurry. Application note: if another unit tells your clerks to skip a required intake form, you say no, you tell that unit, and you escalate if they push. A side spreadsheet is a second, secret process.",
    rules: [
      "Posted requirements apply to friendly units too.",
      "Do not leave the choice to each clerk.",
      "Escalate pressure to skip a control.",
    ],
    prompt: "A sister unit wants your clerks to skip the intake form.",
    steps: [
      "The form is required.",
      "Tell the other unit.",
      "Escalate if they insist.",
    ],
    answer: "Keep the form and escalate the pressure.",
  },
}

const lessonMistakes: Record<string, [string, string]> = {
  leadership: [
    "Letting a senior employee cancel a posted schedule.",
    "Correcting conduct by embarrassing someone in the briefing.",
  ],
  "decision-making": [
    "Signing the routine item while a safety hazard waits.",
    "Approving leave because you trust the person, not the balance.",
  ],
  delegation: [
    "Keeping every draft because teaching takes time.",
    "Taking the task back at the first locked folder.",
  ],
  "conflict resolution": [
    "Letting a counter argument run while residents wait.",
    "Denying favoritism before you open the assignment log.",
  ],
  "employee discipline": [
    "Skipping the written step for a strong worker.",
    "Announcing a lapse in the staff meeting.",
  ],
  "performance management": [
    "Ending the check-in with fine and no example.",
    "Dropping a standard after one good month.",
  ],
  communication: [
    "Assuming the intranet replaced a briefing.",
    "Promising to overturn a denial to quiet a line.",
  ],
  accountability: [
    "Writing someone up for a deadline you never set.",
    "Naming only the typist when you approved the letter.",
  ],
  "ethical decision-making": [
    "Taking the bidder's lunch because the field does it.",
    "Moving a friend's file because one case will not show.",
  ],
  "problem-solving": [
    "Telling clerks to try harder on a broken form.",
    "Siding with a clean log before you open the files.",
  ],
  "workplace professionalism": [
    "Treating the team chat as outside of work.",
    "Keeping a public snap because the instruction was correct.",
  ],
  "team management": [
    "Leaving the new hire off the briefing list.",
    "Asking in group chat if one person minds closing every night.",
  ],
  "employee complaints": [
    "Firing on one account.",
    "Reading an unsigned note aloud to find a culprit.",
  ],
  prioritization: [
    "Clearing the inbox before the noon note.",
    "Writing the newsletter while a safety list is due.",
  ],
  "time management": [
    "Saving the due file for after every status meeting.",
    "Typing the file on mute during a meeting.",
  ],
  "organizational responsibility": [
    "Skipping a required form for a busy sister unit.",
    "Hiding skipped cases on a side spreadsheet.",
  ],
}

export const managementLessons: Lesson[] = Object.entries(lessonCopy).map(
  ([topic, copy], index) => ({
    id: `management-${topic.replaceAll(" ", "-")}`,
    moduleId: "management",
    topic,
    title: copy.title,
    objectives: [...copy.objectives],
    explanation: copy.explanation,
    rules: [...copy.rules],
    examples: [
      {
        prompt: copy.prompt,
        steps: [...copy.steps],
        answer: copy.answer,
      },
    ],
    mistakes: [...(lessonMistakes[topic] ?? ["Guessing.", "Skipping the record."])],
    practiceIds: managementQuestions
      .filter((question) => question.topic === topic)
      .map((question) => question.id),
    order: index + 1,
  }),
)
