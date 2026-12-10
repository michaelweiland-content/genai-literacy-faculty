'use strict';
const CONTENT={
 "cases": [
  {
   "short": "Case 1",
   "title": "Real materials in, practice cases out",
   "facts": [
    "A marketing instructor wants AI to turn real examples into short practice cases for an upcoming unit.",
    "The plan uploads two things: five student marketing plans from last term (with names, employers, and personal stories) and a licensed business case study from the library.",
    "The instructor hasn't checked whether student information is allowed in the chosen AI tool, or what the case study's license permits.",
    "The goal is practice spotting weak evidence. The instructor could write short made-up examples that show the same errors."
   ],
   "stages": [
    {
     "name": "Student plans",
     "prompt": "What should happen with the student plans?",
     "quote": false,
     "options": [
      "Upload them, and tell the AI to ignore names, employers, and personal stories.",
      "Leave them out, and write made-up examples that show the same weak evidence.",
      "Delete the names first, then upload the plans, since the rest isn't identifying."
     ],
     "answer": 1,
     "feedback": [
      "The details would already be in the tool. Telling the AI to ignore them doesn't change what was shared.",
      "It keeps the teaching purpose and removes an input the task doesn't need.",
      "Employers and personal stories can still identify students, and the tool question is still open."
     ]
    },
    {
     "name": "Licensed case study",
     "prompt": "What about the licensed case study?",
     "quote": false,
     "options": [
      "Upload it, because library access means it can be used for any course purpose.",
      "Ask AI to paraphrase it heavily, so the license no longer applies to the result.",
      "Hold that upload until the license is checked, and use your own examples."
     ],
     "answer": 2,
     "feedback": [
      "Being able to read it doesn't settle uploading it or sharing an adaptation.",
      "Paraphrasing doesn't remove license conditions.",
      "It separates the open question from work that can go ahead now."
     ]
    },
    {
     "name": "Independent check",
     "prompt": "Which checks should the instructor do?",
     "quote": false,
     "options": [
      "Check your institution’s guidance for this tool and data type, and read the case's license terms.",
      "Ask the AI whether the uploads are allowed, and keep a copy of its answer as a record.",
      "Ask a colleague whether they have uploaded similar files without running into trouble."
     ],
     "answer": 0,
     "feedback": [
      "These check the actual information, tool, and material. Note anything still unclear, and keep that step on hold.",
      "An AI answer isn't a permission decision.",
      "Someone else's upload shows it's possible, not that it's allowed."
     ]
    }
   ],
   "notePrompt": "In one or two sentences: what would you change or keep, and why?",
   "example": "I'd replace the student plans with made-up examples and hold the case study until I've read its license. My checks are your institution’s guidance for this tool and the case study's license terms."
  },
  {
   "short": "Case 2",
   "title": "A polished draft with hidden problems",
   "facts": [
    "An instructor uses their own notes, appropriately, to have AI draft six fictional company cases for a management course.",
    "In every case, junior employees ignore the evidence and senior managers supply the right answer. The case facts don't explain why seniority should matter.",
    "The drafts say they are based on interviews with managers (none happened) and cite a precise statistic whose source no one has checked.",
    "A draft note for students says every source has been verified. That check hasn't happened."
   ],
   "stages": [
    {
     "name": "Fairness",
     "prompt": "How should the pattern be fixed?",
     "quote": false,
     "options": [
      "Rework who uses evidence well, so each outcome follows the facts, not seniority.",
      "Change every character's name and job title, but keep the same roles and outcomes.",
      "Add a sentence at the start of the set stating that all the cases are inclusive."
     ],
     "answer": 0,
     "feedback": [
      "It fixes the assumption and keeps the learning goal.",
      "New names leave the same pattern in place.",
      "A statement doesn't change what the cases say."
     ]
    },
    {
     "name": "Accuracy and transparency",
     "prompt": "What must change before students see the cases?",
     "quote": false,
     "options": [
      "Keep the interview claim and the statistic, since realistic details engage students.",
      "Label them fictional, drop the interview claim, check the statistic, fix the note.",
      "Add an “AI-assisted” label, and leave the claims and the student note as they are."
     ],
     "answer": 1,
     "feedback": [
      "Engagement doesn't justify presenting invented evidence as real.",
      "It fixes the evidence and how the cases are described. If the statistic can't be supported, remove it.",
      "A label can't fix false claims or a note that overstates your review."
     ]
    },
    {
     "name": "Independent check",
     "prompt": "Which review would catch these problems?",
     "quote": false,
     "options": [
      "Ask the AI to review its own cases for bias and to confirm the citation looks right.",
      "Check that the citation lists an author, a title, a year, and a journal name.",
      "Read the cited source, then check each case and the pattern across the set."
     ],
     "answer": 2,
     "feedback": [
      "The AI's review is another suggestion, not an independent check.",
      "A complete-looking citation can still be invented or irrelevant.",
      "It tests the evidence directly and looks at each case and the whole set."
     ]
    }
   ],
   "notePrompt": "In one or two sentences: what would you change or keep, and why?",
   "example": "I'd rework the pattern so outcomes follow the facts, label the cases fictional, drop the interview claim, and verify or remove the statistic. The note to students would describe only the checks I actually did."
  },
  {
   "short": "Case 3",
   "title": "A plan that's ready for development",
   "facts": [
    "An instructor plans a comparison task using made-up sales data, already confirmed as OK for their AI tool.",
    "AI will draft a chart and a text table with the same data. Students compare two regions and justify a recommendation.",
    "The plan includes checking the data, both formats, and the task before students see it. No license or information questions are open.",
    "Later in the unit, the instructor wants AI to draft feedback on students' recommendations."
   ],
   "stages": [
    {
     "name": "Status",
     "prompt": "Which status fits the next step?",
     "quote": false,
     "options": [
      "Hold everything, because AI-assisted materials can never be made fully accessible.",
      "Publish now, since the planned text table already shows the task is accessible.",
      "Proceed with this step, and keep the planned checks before students see it."
     ],
     "answer": 2,
     "feedback": [
      "Nothing specific is unresolved. A general worry isn't a reason to hold.",
      "A planned check isn't a completed one. Nothing has been built or tested yet.",
      "The step is bounded, and the plan keeps the task the same across formats."
     ]
    },
    {
     "name": "Access check",
     "prompt": "What belongs in the later check?",
     "quote": false,
     "options": [
      "Compare both formats with the data, and confirm students can do the same task.",
      "Accept the AI's statement that the chart and the table contain the same information.",
      "Drop the comparison from the text version so it is simpler for students to complete."
     ],
     "answer": 0,
     "feedback": [
      "It checks accuracy, access, and that the learning task stays the same.",
      "Equivalence needs your inspection of the actual outputs.",
      "That changes the learning task. Find an equivalent that keeps the goal."
     ]
    },
    {
     "name": "Feedback",
     "prompt": "How should the AI-drafted feedback be handled?",
     "quote": false,
     "options": [
      "Send it as written, since the AI drafted it from the same rubric students received.",
      "Review each comment against the student's work and the rubric before sending it.",
      "Send it, and ask students to report any feedback that seems wrong or unhelpful."
     ],
     "answer": 1,
     "feedback": [
      "A rubric-based draft can still misread a student's work.",
      "Anything that affects a student gets your review first.",
      "That shifts the checking to students, after the fact."
     ]
    }
   ],
   "notePrompt": "In one or two sentences: what would you change or keep, and why?",
   "example": "I'd proceed with this step and check both formats against the data before students use them. I'd review every AI-drafted feedback comment against the student's work before sending it."
  }
 ]
};
