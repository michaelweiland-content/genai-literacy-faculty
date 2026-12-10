'use strict';
const CONTENT = {
 "sources": [
  "My own teaching resource",
  "A provided business case"
 ],
 "modes": [
  "Creating something new",
  "Adapting material I'm allowed to use"
 ],
 "statuses": [
  "Ready for a stated use",
  "Revise, then recheck",
  "Hold until a question is resolved"
 ],
 "cases": [
  {
   "title": "Taco Sol: break-even pricing",
   "facts": [
    "Introduction to Marketing, about 60 students, in person. This continues the Taco Sol case from Module 5.",
    "Taco Sol, a food truck, sells tacos for $4 each. Ingredients and packaging cost $1.50 per taco. Monthly fixed costs are $3,000. The owner is thinking about raising the price to $4.50.",
    "Build the full resource: one practice problem with three questions, plus an answer key in a separate file.",
    "Learning goal: students calculate a break-even point and explain what it means for a pricing decision.",
    "The scenario is invented, so all of it can go into an AI chat tool. No student work is involved."
   ],
   "spec": [
    [
     "Goal",
     "Students calculate break-even and recommend a price for Taco Sol, with reasons."
    ],
    [
     "Learners will",
     "Compare break-even at $4 and at $4.50, then defend one price."
    ],
    [
     "Criteria",
     "Correct math. Questions that require the numbers. Student version and answer key in separate files."
    ]
   ],
   "starter": "I'm building a practice problem for Introduction to Marketing (about 60 students). Learning goal: students calculate break-even and recommend a price, with reasons.\n\nCase: Taco Sol, a food truck, sells tacos for $4 each. Ingredients and packaging cost $1.50 per taco. Monthly fixed costs are $3,000. The owner is thinking about raising the price to $4.50.\n\nDraft one problem with three questions that make students use the numbers. Put the answer key in a separate section labeled Instructor notes. Stop after one draft so I can review it.",
   "revise": [
    [
     "What the draft missed",
     "Question 3 asked students to define break-even instead of recommending a price."
    ],
    [
     "My follow-up",
     "Question 3 lets students answer without the numbers. Revise it so they compare both prices and defend one."
    ],
    [
     "The real change",
     "Question 3 now asks for a recommendation backed by both break-even points."
    ],
    [
     "What I kept",
     "Accepted the new question 3 and edited its wording. Rejected an added hint that gave away the answer."
    ]
   ],
   "checks": [
    [
     "Content",
     "Redid the math by hand: 1,200 tacos at $4 and 1,000 at $4.50. The key said 1,100 for $4.50, so I fixed it."
    ],
    [
     "As a learner",
     "Question 2 didn't say the cost stays $1.50 at the new price. I added it."
    ],
    [
     "File",
     "Opened the Word file: headings in order, the cost table has a header row, no images."
    ],
    [
     "Fixes",
     "Fixed the key and question 2, then rechecked the key."
    ]
   ],
   "decide": [
    [
     "AI's role",
     "AI drafted the problem and questions. I rewrote question 3, corrected the answer key, and checked the math and the file."
    ],
    [
     "Status",
     "Ready for my next pricing class, as an in-class practice with the corrected key."
    ],
    [
     "How I'll know",
     "Students should defend a price using both break-even points. If most only restate the formula, I'll rework question 3."
    ]
   ]
  },
  {
   "title": "Northline Apparel: a supplier dilemma",
   "facts": [
    "Upper-division business ethics course, about 35 students, fully online, with weekly discussion boards. This continues the Northline Apparel case from Module 5.",
    "Northline Apparel learns that its lowest-cost supplier failed two factory safety inspections (blocked fire exits and missing machine guards). Switching suppliers would raise costs by 8% and delay the fall line by six weeks. A large retail customer expects on-time delivery.",
    "Build the full resource: three discussion questions, each with a short instructor note kept separate from the student version.",
    "Learning goal: students weigh stakeholder interests and defend a recommendation with evidence from the case.",
    "The case is invented. No student posts are shared with the AI."
   ],
   "spec": [
    [
     "Goal",
     "Students weigh stakeholder interests and defend a recommendation with evidence from the case."
    ],
    [
     "Learners will",
     "Compare how each option affects workers, customers, and the company, then recommend one."
    ],
    [
     "Criteria",
     "Each question requires case evidence and names at least two stakeholders. Instructor notes kept separate."
    ]
   ],
   "starter": "I'm building discussion questions for an online, upper-division business ethics course (about 35 students). Learning goal: students weigh stakeholder interests and defend a recommendation with evidence from the case.\n\nCase: Northline Apparel learns that its lowest-cost supplier failed two factory safety inspections (blocked fire exits and missing machine guards). Switching suppliers would raise costs by 8% and delay the fall line by six weeks. A large retail customer expects on-time delivery.\n\nWrite three discussion questions, each with a short instructor note on what a strong post includes. Keep the notes in a separate section. Stop after one draft so I can review it.",
   "revise": [
    [
     "What the draft missed",
     "All three questions asked students to pick a side. None asked them to weigh who is affected."
    ],
    [
     "My follow-up",
     "These questions let students pick a side without weighing stakeholders. Revise question 1 so students compare effects on workers, customers, and the company first."
    ],
    [
     "The real change",
     "Question 1 now asks students to compare stakeholder effects before they recommend anything."
    ],
    [
     "What I kept",
     "Accepted the new question 1. Rejected a suggested “correct answer” added to the student version."
    ]
   ],
   "checks": [
    [
     "Content",
     "Reread the case: the 8% cost increase and six-week delay match the questions. No invented facts."
    ],
    [
     "As a learner",
     "Question 3 could be answered without the case, so I added “using two facts from the case.”"
    ],
    [
     "File",
     "Previewed the Canvas discussion: numbered questions, and the notes aren't visible to students."
    ],
    [
     "Fixes",
     "Fixed question 3, then rechecked its instructor note."
    ]
   ],
   "decide": [
    [
     "AI's role",
     "AI drafted three questions and notes. I rewrote questions 1 and 3 and checked them against the case."
    ],
    [
     "Status",
     "Ready for the week 5 discussion in my course."
    ],
    [
     "How I'll know",
     "Strong posts weigh at least two stakeholders with case evidence. If most just pick a side, I'll revise the prompt."
    ]
   ]
  }
 ],
 "generic": {
  "spec": [
   [
    "Goal",
    "Students compare two options and recommend one, using evidence."
   ],
   [
    "Learners will",
    "Work through a short case and defend a choice."
   ],
   [
    "Criteria",
    "Accurate content. Questions that require the evidence. A clear, readable layout."
   ]
  ],
  "starter": "I'm building [the resource] for [course and level]. Learning goal: [goal].\n\nHere is the material: [your case, facts, or the material you're adapting].\n\nDraft [one short resource] that asks students to [what learners will do]. Keep instructor notes in a separate section. Stop after one draft so I can review it.",
  "revise": [
   [
    "What the draft missed",
    "The last question asked for a definition instead of the reasoning in my goal."
   ],
   [
    "My follow-up",
    "This question lets students answer without the evidence. Revise it so they compare both options and defend one."
   ],
   [
    "The real change",
    "The question now requires a justified choice, not recall."
   ],
   [
    "What I kept",
    "Accepted the new question. Rejected a hint that gave away the answer."
   ]
  ],
  "checks": [
   [
    "Content",
    "Checked every fact and number myself."
   ],
   [
    "As a learner",
    "Tried the task using only the student version and added a missing detail."
   ],
   [
    "File",
    "Checked headings, tables, and links in the format students will get."
   ],
   [
    "Fixes",
    "Fixed what I found and rechecked the parts it affected."
   ]
  ],
  "decide": [
   [
    "AI's role",
    "AI drafted the resource. I rewrote one question and checked the content and the file."
   ],
   [
    "Status",
    "Ready for my next class, for this practice."
   ],
   [
    "How I'll know",
    "Students should justify a choice with evidence. If they only repeat the wording, I'll rework the task."
   ]
  ]
 },
 "steps": [
  "Define the resource",
  "Draft and revise",
  "Check it",
  "Decide and explain",
  "Review and complete"
 ],
 "checks": []
};
