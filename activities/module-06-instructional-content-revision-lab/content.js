'use strict';
const CONTENT={
 "cases": [
  {
   "short": "Case 1",
   "title": "A draft that gives away the answer",
   "facts": [
    "Professor Nguyen teaches Principles of Finance: about 80 students, in person.",
    "Learning goal: students compare leasing and buying, using the numbers, and recommend one with reasons.",
    "The scenario: Sunrise Bakery needs a delivery van. Buying costs $32,000 up front. Leasing costs $2,000 down plus $650 a month for four years.",
    "The AI's first draft ends: “Leasing is clearly the better choice. Question 1: Define a lease.”",
    "Everything in the case is invented, so it's fine to share in an AI chat tool."
   ],
   "stages": [
    {
     "name": "The follow-up",
     "prompt": "Which follow-up best directs a real revision?",
     "quote": false,
     "options": [
      "Drop the conclusion; have students compare total costs and defend a choice.",
      "Make the case more engaging, and give the bakery a catchy name and a short backstory.",
      "Keep the conclusion, but add a question asking students whether they agree with it."
     ],
     "answer": 0,
     "feedback": [
      "It fixes what students must do: use the numbers and justify a choice.",
      "The giveaway conclusion and the recall question would still be there. That's a cosmetic change.",
      "Students could still agree without doing the math. The conclusion still steers them."
     ]
    },
    {
     "name": "Check the numbers",
     "prompt": "The revised answer key says buying saves $3,000 over four years. How should Professor Nguyen check it?",
     "quote": false,
     "options": [
      "Ask the AI to confirm the answer key, and keep its reply as the record.",
      "Redo the totals herself: $2,000 plus 48 payments of $650, against $32,000.",
      "Trust it, since the AI wrote both the case and the key, so the two should match."
     ],
     "answer": 1,
     "feedback": [
      "AI confirming its own answer isn't an independent check.",
      "Leasing totals $33,200, so buying saves $1,200, not $3,000. Her own math caught the error.",
      "The case and key matching each other doesn't mean either one is right."
     ]
    },
    {
     "name": "Ready?",
     "prompt": "She fixes the key and rechecks it. The case now asks for a comparison. What status fits her next class?",
     "quote": false,
     "options": [
      "Ready for any course or instructor, because it passed one round of checks.",
      "Hold it, because any AI-drafted resource has to wait for a later review.",
      "Ready for her next class as a practice case, with the corrected key."
     ],
     "answer": 2,
     "feedback": [
      "Her checks support her class and purpose, not every possible use.",
      "AI drafting isn't a reason to hold. What matters is whether her checks support the use.",
      "Her checks support this specific use. That's what “ready” means here."
     ]
    }
   ],
   "notePrompt": "In one or two sentences: what would you change or keep, and why?",
   "example": "I'd drop the giveaway conclusion and have students compare total costs and defend a choice. I'd redo the totals myself, which caught the $3,000 error, and mark it ready only for my class."
  },
  {
   "short": "Case 2",
   "title": "An adaptation that removes the thinking",
   "facts": [
    "Professor Ramirez teaches Business Communication: about 45 students, online.",
    "She's adapting her own assignment: students write an email telling loyal members of a local gym about a 15% price increase.",
    "The original asks students to analyze the audience, decide what to say first, and explain their choices in a short memo.",
    "She asked AI to make the instructions easier to follow. Its version is a fill-in-the-blank template: “Dear [Name], We are raising prices because [reason]…”",
    "Learning goal: students adapt a difficult message to its audience and justify their choices."
   ],
   "stages": [
    {
     "name": "What to keep",
     "prompt": "What must the adaptation keep?",
     "quote": false,
     "options": [
      "The exact wording of the original instructions, so nothing changes at all.",
      "The audience analysis and the memo explaining students' choices.",
      "The template, since it makes the email much faster for students to write."
     ],
     "answer": 1,
     "feedback": [
      "Clearer wording is the point of adapting. The thinking is what must stay.",
      "Those are where students make and defend the choices the goal is about.",
      "The template makes the choices for students, which removes the learning."
     ]
    },
    {
     "name": "The revision request",
     "prompt": "Which request best fixes the adaptation?",
     "quote": false,
     "options": [
      "Make the template friendlier, and add a sample sentence for each blank.",
      "Shorten the instructions further, so students can finish in ten minutes.",
      "Drop the template; number the steps and keep the memo."
     ],
     "answer": 2,
     "feedback": [
      "Sample sentences make the template even more complete. Students would still just fill in blanks.",
      "Shorter isn't the goal. The thinking has to stay in.",
      "Clearer steps help students, and the memo keeps the reasoning they must do."
     ]
    },
    {
     "name": "After formatting",
     "prompt": "A final formatting pass in Word drops the step that asks for the memo. What should she do?",
     "quote": false,
     "options": [
      "Put the memo step back, then recheck what depends on it.",
      "Leave it out, since students can still write a good email without it.",
      "Ask the AI whether anything important was lost in the formatting."
     ],
     "answer": 0,
     "feedback": [
      "A changed part needs its own check. Her grading notes may point to the memo too.",
      "The memo is where students justify their choices, which is the learning goal.",
      "She can see the problem herself. Asking AI isn't a check of the file."
     ]
    }
   ],
   "notePrompt": "In one or two sentences: what would you change or keep, and why?",
   "example": "I'd drop the template, number the steps, and keep the audience analysis and memo. When the memo step went missing, I'd restore it and recheck my grading notes."
  },
  {
   "short": "Case 3",
   "title": "Ready to post, or not yet?",
   "facts": [
    "Dr. Kim teaches Operations and Supply Chain: about 60 students, hybrid.",
    "With AI's help, she built a short practice set on reorder points for a neighborhood hardware store.",
    "AI drafted the scenario and three problems. She rewrote problem 2 and checked every answer by hand.",
    "The weekly demand chart is an image with no text description. She hasn't checked the file with a screen reader.",
    "She plans to post the set in Canvas next week."
   ],
   "stages": [
    {
     "name": "AI's role",
     "prompt": "Which note on AI's role is accurate?",
     "quote": false,
     "options": [
      "I created this practice set myself, with some light editing help from a tool.",
      "AI drafted, checked, and verified everything, including accessibility.",
      "AI drafted the problems; I rewrote problem 2 and checked every answer."
     ],
     "answer": 2,
     "feedback": [
      "It hides AI's real contribution.",
      "She checked the answers, not accessibility, and AI didn't verify anything.",
      "It says what AI did and what she did, and claims no check she didn't do."
     ]
    },
    {
     "name": "Status",
     "prompt": "What status fits posting it in Canvas next week?",
     "quote": false,
     "options": [
      "Ready, since every answer has been checked by hand.",
      "Revise: describe the chart in text, then recheck.",
      "Hold all of it until a full classroom trial is complete."
     ],
     "answer": 1,
     "feedback": [
      "The answers are fine, but some students can't read the chart yet.",
      "One specific fix stands between this set and its use.",
      "A classroom trial isn't needed to post a practice set. One fix is."
     ]
    },
    {
     "name": "Learning value",
     "prompt": "How should she plan to see whether the set helps students learn?",
     "quote": false,
     "options": [
      "Ask students afterward whether they enjoyed the practice set and found it helpful.",
      "Count how many students open the practice set in Canvas during the week.",
      "Look at whether students set reorder points using demand and lead time."
     ],
     "answer": 2,
     "feedback": [
      "Liking it doesn't show they can do the task.",
      "Opening it shows access, not learning.",
      "That's the skill the set is for, so their work shows whether it helped."
     ]
    }
   ],
   "notePrompt": "In one or two sentences: what would you change or keep, and why?",
   "example": "My AI note would say AI drafted the problems and I rewrote problem 2 and checked the answers. I'd describe the chart in text before posting, then look at whether students use demand and lead time."
  }
 ]
};
