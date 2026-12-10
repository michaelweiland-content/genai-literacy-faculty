'use strict';
const CONTENT={
 "cases": [
  {
   "short": "Case 1",
   "title": "Familiar company, unfamiliar industry",
   "facts": [
    "Business strategy course. Students should compare two strategic options using a stated criterion and case evidence.",
    "In 12 paired practice responses, 9 students justify the comparison for a familiar consumer company; 4 do so for an unfamiliar industrial supplier.",
    "The supplier case also has longer sentences and more industry terms, so the tasks differ in more than familiarity."
   ],
   "constraints": [
    "Ten minutes for a follow-up practice.",
    "No new software or significant grading.",
    "Instructor-written cases can be shared.",
    "Why performance differs is not yet known."
   ],
   "stages": [
    {
     "name": "Frame the need",
     "prompt": "Which statement best frames the case?",
     "quote": true,
     "options": [
      "Students won't put effort into unfamiliar industries, so the follow-up should stress effort and accountability.",
      "Students have mastered the criterion, since most succeeded with the consumer company; the supplier case is an outlier.",
      "Students should justify a comparison with a criterion and evidence. Performance differs; the cause is unknown."
     ],
     "answer": 2,
     "feedback": [
      "The responses don't show effort or motivation. Start with what students did.",
      "One success doesn't show mastery across contexts or explain the second result.",
      "It ties the goal to the observation and leaves the cause open."
     ]
    },
    {
     "name": "Examine an explanation",
     "turns": [
      [
       "Faculty",
       "Help me examine this pattern before suggesting a change."
      ],
      [
       "AI",
       "The supplier case proves students don't understand the criterion. Repeat the introductory lecture."
      ]
     ],
     "prompt": "Which follow-up best examines that claim?",
     "quote": true,
     "options": [
      "What supports that? Students may struggle to apply the criterion to a new industry or to read the case. How could I tell?",
      "Since the supplier case shows the cause, draft the lecture now and add a quiz to confirm students understand the criterion.",
      "Role-play each of the twelve students and tell me, in their words, exactly why they struggled with the supplier case."
     ],
     "answer": 0,
     "feedback": [
      "It questions the inference and keeps two explanations open.",
      "The plan rests on an unverified diagnosis.",
      "Simulated students aren't evidence about these students."
     ]
    },
    {
     "name": "Identify evidence",
     "prompt": "Which next check is most useful?",
     "quote": false,
     "options": [
      "Ask the AI to rate how likely each explanation is, then treat the highest-rated one as the cause.",
      "Review the reasoning in the existing responses, then try a short follow-up case in plainer language.",
      "Survey whether students enjoy the course, then use the share of positive answers to pick an explanation."
     ],
     "answer": 1,
     "feedback": [
      "A likelihood rating doesn't establish the cause.",
      "It examines relevant work and a possible language barrier. Note that changing the wording limits direct comparison.",
      "Enjoyment doesn't distinguish these explanations."
     ]
    },
    {
     "name": "Compare approaches",
     "intro": "Two possible follow-ups. Neither has been tried in this class.",
     "table": {
      "head": [
       "Approach",
       "Students would…",
       "Question to examine"
      ],
      "rows": [
       [
        "Worked comparison",
        "Review a short worked comparison, then explain one evidence-to-criterion link",
        "Does seeing the reasoning help, and can students explain the link afterward?"
       ],
       [
        "Case contrast",
        "Compare two short company cases and explain which details matter for the criterion",
        "Are students prepared, with enough language support, to reason on their own?"
       ]
      ]
     },
     "prompt": "Which comparison is most defensible?",
     "quote": false,
     "options": [
      "The worked comparison must be best, because students rarely learn from trying on their own before they see a full model.",
      "Both fit the goal: one models the process, one reveals independent reasoning. Weigh preparation, time, and evidence.",
      "The case contrast is best because it is more engaging and innovative; workload, language, and the time limit can wait."
     ],
     "answer": 1,
     "feedback": [
      "That's a universal claim that ignores context.",
      "It links each option to the learning work and names real tradeoffs.",
      "Novelty doesn't show fit, and the constraints matter before choosing."
     ]
    },
    {
     "name": "Choose and check",
     "intro": "The instructor provisionally chooses the case contrast.",
     "prompt": "Which plan keeps the decision accountable?",
     "quote": false,
     "options": [
      "Tell the class the problem is solved, then run the case contrast so students see it as the fix for their difficulty.",
      "Run the case contrast and count completed responses; a high completion rate shows students can now justify the comparison.",
      "Check the cases for clear language, run the practice, see how students link criterion to evidence, and revise as needed."
     ],
     "answer": 2,
     "feedback": [
      "No result has been observed yet.",
      "Completion doesn't show the quality of reasoning.",
      "It checks before use, looks at relevant work, and allows revision. Treat results as local evidence, not proof of a cause."
     ]
    }
   ],
   "notePrompt": "In two or three sentences: separate what you observed from an explanation, justify a next step, and name what would make you reconsider.",
   "example": "Weaker performance on the supplier case is observed; difficulty transferring the criterion and difficulty with the industry language are both possible. I would review the existing responses and try a short case contrast in plainer language. If explanations stay weak, I would add support before drawing a stronger conclusion."
  },
  {
   "short": "Case 2",
   "title": "More discussion, or stronger analysis?",
   "facts": [
    "Asynchronous marketing course. Students should support a recommendation with a specific figure from a case and explain the connection.",
    "In ten fictional discussion posts, eight make a recommendation; four explain how a cited figure supports it.",
    "It's not yet clear whether students need a clearer model, more practice, or clearer expectations."
   ],
   "constraints": [
    "A live meeting can't be required.",
    "A change must replace an existing task and add no more than about 15 minutes of student work or significant grading.",
    "Only instructor-written descriptions go into the AI chat; real student posts are reviewed separately."
   ],
   "stages": [
    {
     "name": "Identify the need",
     "prompt": "Which statement best frames the concern?",
     "quote": true,
     "options": [
      "Students need to explain how a figure supports a recommendation; most posts leave that link out.",
      "The discussion board needs more words, so the next step should set a higher minimum length for every post.",
      "Students who write short posts aren't interested in marketing, so the next step should focus on motivating them."
     ],
     "answer": 0,
     "feedback": [
      "It names the reasoning that needs attention.",
      "Length isn't the learning goal.",
      "Nothing in the case supports this claim about motivation."
     ]
    },
    {
     "name": "Examine the diagnosis",
     "turns": [
      [
       "AI",
       "A live debate will fix this because students are disengaged."
      ]
     ],
     "prompt": "Which response best supports a teaching decision?",
     "quote": true,
     "options": [
      "Schedule a required evening debate; students who can't attend can watch the recording afterward and post a reply.",
      "Make the debate competitive, with points for the strongest arguments, so students feel they have to take part.",
      "Disengagement isn't shown, and a live session won't fit. Might students need a model or clearer expectations?"
     ],
     "answer": 2,
     "feedback": [
      "It ignores the access constraint and accepts an unsupported diagnosis.",
      "Competition doesn't make students practice the target reasoning, and the access problem remains.",
      "It questions the assumption, respects the constraint, and keeps options open."
     ]
    },
    {
     "name": "Choose evidence",
     "prompt": "Which check would best inform the next decision?",
     "quote": false,
     "options": [
      "Ask the AI to simulate disengaged students, then treat its answers as the reason real students skip the link.",
      "Check whether the directions ask students to explain the figure, then review a short post that requires it.",
      "Use the total number of posts and replies as the main measure of whether students support recommendations."
     ],
     "answer": 1,
     "feedback": [
      "A simulation can raise a question but can't show what these students think.",
      "It checks the task expectations and the target reasoning. Treat the result as evidence about this task, not motivation.",
      "Post counts don't show whether the figure supports the recommendation."
     ]
    },
    {
     "name": "Compare alternatives",
     "intro": "Two asynchronous options remain.",
     "table": {
      "head": [
       "Approach",
       "Students would…",
       "Tradeoff"
      ],
      "rows": [
       [
        "Individual analysis note",
        "Explain how one figure supports a recommendation, then compare with an instructor example",
        "Simpler to schedule; less exposure to other students' thinking"
       ],
       [
        "Peer review exchange",
        "Read a peer's recommendation and judge whether its figure supports it",
        "Adds another perspective; depends on timing and clear peer-feedback guidance"
       ]
      ]
     },
     "prompt": "Which comparison best supports a choice?",
     "quote": false,
     "options": [
      "Both fit the goal. The note fits the time limit more easily; peer review adds a perspective but needs coordination.",
      "Both are asynchronous, so their timing, access, and feedback demands are the same; either can be chosen without comparison.",
      "Peer review is always stronger because another student is involved, and students learn socially whatever the timing."
     ],
     "answer": 0,
     "feedback": [
      "It compares the options on learning and practical tradeoffs without naming a universal winner.",
      "Asynchronous options can still differ in timing and access demands.",
      "Involving a peer doesn't by itself make the activity better."
     ]
    },
    {
     "name": "Define an evaluation",
     "intro": "The instructor provisionally chooses the individual analysis note.",
     "prompt": "Which plan best shows whether to keep or revise it?",
     "quote": false,
     "options": [
      "Ask students whether they liked the note, and treat positive reactions as proof that their analysis has improved.",
      "Ask the AI to predict whether the note will work for this class, and use that prediction as the evaluation.",
      "Check the example against the goal, use the note, review how students explain the figure, and revise if needed."
     ],
     "answer": 2,
     "feedback": [
      "Reactions describe the experience, not the target reasoning.",
      "A prediction isn't an observed result.",
      "It checks the learning target and practical fit and leaves room to revise. Also watch workload and access."
     ]
    }
   ],
   "notePrompt": "In two or three sentences: explain why your chosen approach fits the need and constraints, name a tradeoff, and say what would make you revisit it.",
   "example": "I would try the individual analysis note because it asks directly for the missing link and avoids a peer-timing dependency within fifteen minutes. It offers less exposure to other students' thinking. I would review the explanations and workload before deciding to keep it, add a model, or try peer review."
  }
 ]
};
