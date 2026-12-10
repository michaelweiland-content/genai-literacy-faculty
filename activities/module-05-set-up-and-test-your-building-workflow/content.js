'use strict';
const CONTENT = {
 "tools": [
  "ChatGPT Edu",
  "Google Gemini",
  "Copilot Chat",
  "Claude",
  "Another eligible AI tool"
 ],
 "sources": [
  "My own teaching task",
  "A provided business case"
 ],
 "cases": [
  {
   "title": "Taco Sol: break-even pricing for a food truck",
   "facts": [
    "Professor Alvarez teaches Introduction to Marketing: about 60 students, in person.",
    "Last term, most students could calculate a break-even point but couldn't explain what it meant for a pricing decision. She wants one new practice problem for the pricing unit.",
    "The scenario: Taco Sol, a food truck, sells tacos for $4 each. Ingredients and packaging cost $1.50 per taco. Monthly fixed costs are $3,000: truck payment $1,800, permits $400, insurance $300, and fuel $500. The owner is thinking about raising the price to $4.50.",
    "She needs one problem with three questions: the break-even point at $4, the break-even point at $4.50, and which price the owner should choose and why. She wants a student version and a separate answer key.",
    "Learning goal: students calculate a break-even point and explain what it means for a pricing decision.",
    "OK to share: the scenario is invented, so all of it can go into an AI chat tool. No student work is involved.",
    "Where it goes: a handout in class, also posted in Canvas as a Word document."
   ],
   "instructions": [
    [
     "What to do",
     "Draft one practice problem from my brief, with three questions for students."
    ],
    [
     "If something is missing",
     "If the learning goal is missing, ask me for it before drafting."
    ],
    [
     "How to format it",
     "Put the student version first. Put the answer key under a heading that says Instructor notes."
    ],
    [
     "When to stop",
     "Stop after one problem so I can review it before you write more."
    ]
   ],
   "testMessage": "[Paste your reusable instructions here.]\n\nBrief: Introduction to Marketing, about 60 students, in person. Write one practice problem about Taco Sol, a food truck that sells tacos for $4 each. Ingredients and packaging cost $1.50 per taco. Monthly fixed costs are $3,000: truck payment $1,800, permits $400, insurance $300, and fuel $500. The owner is thinking about raising the price to $4.50. Include three questions: the break-even point at $4, the break-even point at $4.50, and which price the owner should choose and why.",
   "fileName": "food-truck-break-even-v1-draft.docx",
   "checkExample": "The heading and the three numbered questions came through. The cost table lost its borders, so I rebuilt it in Word. I moved the answer key into its own file so the student version can't carry the answers."
  },
  {
   "title": "Northline Apparel: a supplier safety dilemma",
   "facts": [
    "Dr. Patel teaches an upper-division business ethics course: about 35 students, fully online, with weekly discussion boards.",
    "Students' posts often pick a side without weighing who is affected. She wants questions that push students to compare stakeholders before they recommend anything.",
    "The case: Northline Apparel, a mid-size clothing company, learns that its lowest-cost supplier failed two factory safety inspections (blocked fire exits and missing machine guards). Switching to the next supplier would raise costs by 8% and delay the fall clothing line by six weeks. A large retail customer expects on-time delivery.",
    "She needs three discussion questions, each with a short instructor note on what a strong post would include.",
    "Learning goal: students weigh stakeholder interests and defend a recommendation with evidence from the case.",
    "OK to share: the case is invented. No student posts are shared with the AI.",
    "Where it goes: a Canvas discussion board. The instructor notes stay separate, for her only."
   ],
   "instructions": [
    [
     "What to do",
     "Write three discussion questions about the case in my brief."
    ],
    [
     "If something is missing",
     "If the learning goal is missing, ask me for it before writing the questions."
    ],
    [
     "How to format it",
     "Number the questions. Put short notes for me under each one, labeled Instructor note."
    ],
    [
     "When to stop",
     "Stop after the three questions so I can review them before you go further."
    ]
   ],
   "testMessage": "[Paste your reusable instructions here.]\n\nBrief: Upper-division business ethics course, about 35 students, fully online, weekly discussion boards. Case: Northline Apparel, a mid-size clothing company, learns that its lowest-cost supplier failed two factory safety inspections (blocked fire exits and missing machine guards). Switching to the next supplier would raise costs by 8% and delay the fall clothing line by six weeks. A large retail customer expects on-time delivery. Write three discussion questions, each with a short instructor note.",
   "fileName": "supplier-dilemma-questions-v1-draft.docx",
   "checkExample": "The numbered questions came through, but the Instructor note labels lost their bold, so they blended into the questions. I made them bold again, then moved the notes into a separate file for me."
  }
 ],
 "genericInstructions": [
  [
   "What to do",
   "Draft one short example from my brief."
  ],
  [
   "If something is missing",
   "If the learning goal is missing, ask me for it before drafting."
  ],
  [
   "How to format it",
   "Put the student version first, and my notes under a heading that says Instructor notes."
  ],
  [
   "When to stop",
   "Stop after one example so I can review it."
  ]
 ],
 "genericTest": "[Paste your reusable instructions here.]\n\nBrief: [Your course, the task, and the format you need. Leave out the learning goal on purpose.]",
 "genericFile": "quiz-feedback-v1-draft.docx",
 "genericCheck": "Headings and lists came through. A table collapsed into plain lines, so I rebuilt it. My instructor notes were mixed in with the student text, so I moved them to a separate file.",
 "kitExample": [
  "tool-notes-what-i-confirmed.docx",
  "brief-and-reusable-instructions.docx",
  "[task]-v1-draft.docx and [task]-v2-reviewed.docx",
  "[task]-instructor-notes.docx",
  "test-and-findings.docx"
 ],
 "steps": [
  "Choose your tool",
  "Write instructions",
  "Test one step",
  "Save and check",
  "Your Workflow Kit",
  "Review and complete"
 ],
 "checks": []
};
