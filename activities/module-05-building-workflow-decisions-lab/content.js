'use strict';
const CONTENT={
 "cases": [
  {
   "short": "Case 1",
   "title": "The tool doesn't match the demo",
   "facts": [
    "Dr. Rivera teaches introductory finance. She wants AI help drafting one practice problem: a $20,000 car loan at 6% over five years, with questions about how much of each payment goes to interest.",
    "At a department meeting, a colleague showed a chat tool with two extras: a “project” area that keeps files together, and a “Download as Word” button. The colleague pays for a personal account.",
    "Dr. Rivera chose a chat tool from her institution’s list of AI tools and signed in with her institutional account. She sent a test message and got a reply, but she doesn't see a project area or a download button.",
    "She has Word and a course folder in OneDrive.",
    "Her planning notes for the unit are all in one document. That document also includes a table of last term's student names and exam scores."
   ],
   "stages": [
    {
     "name": "Tool route",
     "prompt": "Which route fits this task?",
     "quote": false,
     "options": [
      "Hold off until she can use her colleague's tool, with its projects and download button.",
      "Paste her brief into the chat, then copy the reply into a Word document.",
      "Switch to a bot builder, since it can be set up to hold her files."
     ],
     "answer": 1,
     "feedback": [
      "One practice problem only needs messages in and a document out. The missing extras don't block it.",
      "It uses what she confirmed works: she can send messages and get replies, and Word handles the saving.",
      "A bot builder is for creating student-facing bots and interactions, not for open conversation with a model."
     ]
    },
    {
     "name": "The planning notes",
     "prompt": "What should she paste into the chat?",
     "quote": false,
     "options": [
      "The whole planning document, since copying and pasting is her chosen route.",
      "The whole document, with a request that the AI ignore the student table.",
      "Only the loan problem details, leaving the student table out."
     ],
     "answer": 2,
     "feedback": [
      "Pasting text doesn't change what she's allowed to share. Student names and scores aren't needed here.",
      "Once pasted, the names and scores are already shared. Asking the AI to ignore them doesn't undo that.",
      "The task only needs the loan details, and pasting doesn't change what she's allowed to share."
     ]
    },
    {
     "name": "Record the choice",
     "prompt": "What belongs in her record of the tool choice?",
     "quote": false,
     "options": [
      "The tool, how she signed in, and what her test message confirmed.",
      "The features from her colleague's demo, so others know what to look for.",
      "The AI's own description of everything it says it can do."
     ],
     "answer": 0,
     "feedback": [
      "These are the three parts from Video 1, all based on what she actually saw.",
      "The demo shows her colleague's setup, not what her own account can do.",
      "A tool describing itself isn't the same as confirming it by using it."
     ]
    }
   ],
   "notePrompt": "In one or two sentences: what would you change or keep, and why?",
   "example": "I'd paste only the loan details into the AI chat tool and copy the reply into Word. My record names the tool, that I signed in with my institutional account, and that my test message worked."
  },
  {
   "short": "Case 2",
   "title": "Instructions that try to do too much",
   "facts": [
    "Professor Okafor teaches an undergraduate management course. She wants AI help writing short business cases for class discussion, such as a regional coffee chain deciding whether to open a second location.",
    "She saved a set of instructions in a Word document to reuse each week. They read: “Write the whole unit: four cases, discussion questions, an answer key, and a grading rubric. Then post it to my Canvas course.”",
    "The instructions don't say what to do if the learning goal is missing, and they don't say where to stop for her review.",
    "Each week she pastes the instructions into her AI chat tool. A colleague calls them “her skill.”"
   ],
   "stages": [
    {
     "name": "Size of the handoff",
     "prompt": "How should the instructions change?",
     "quote": false,
     "options": [
      "Keep the whole unit, and add “be careful” before the posting step.",
      "Ask for one case and its questions, then stop for review.",
      "Keep everything, but ask the AI to check its own work before posting."
     ],
     "answer": 1,
     "feedback": [
      "“Be careful” doesn't limit what happens, and posting is a decision that stays with the instructor.",
      "One step at a time, with a clear place to stop, is easier to review and fix.",
      "A self-check isn't the instructor's review, and posting stays the instructor's decision."
     ]
    },
    {
     "name": "Test the instructions",
     "prompt": "How should the instructor test the revised instructions?",
     "quote": false,
     "options": [
      "Try them on a short brief that leaves out the learning goal.",
      "Ask the AI whether the instructions are clear, and save its answer as proof.",
      "Run them once on a full brief, and if it works, call them done."
     ],
     "answer": 0,
     "feedback": [
      "This tests one instruction directly. Does the tool ask for the goal, invent one, or keep going?",
      "The AI's opinion of the instructions doesn't show how they actually work.",
      "One success shows that this test worked, not that every future one will. It also skips the missing-goal instruction."
     ]
    },
    {
     "name": "Skill or instructions?",
     "prompt": "Is the colleague right to call these instructions a skill?",
     "quote": false,
     "options": [
      "Yes. Any instructions you save and reuse count as a skill.",
      "Yes, as long as they're long and detailed enough to cover the whole task.",
      "No. A skill is saved in the tool and used automatically when needed."
     ],
     "answer": 2,
     "feedback": [
      "Saving them in your own document doesn't make them a skill. The instructor still pastes them in each time.",
      "Length doesn't matter. A skill is saved in a tool that uses it when a task calls for it.",
      "These are reusable instructions, and that's all this course needs."
     ]
    }
   ],
   "notePrompt": "In one or two sentences: what would you change or keep, and why?",
   "example": "I'd ask for one case and its questions, stop for my review, and keep posting as my own decision. Then I'd test the instructions with a brief that leaves out the learning goal."
  },
  {
   "short": "Case 3",
   "title": "The table didn't survive the copy",
   "facts": [
    "Mr. Chen teaches introductory accounting. The AI drafted a practice problem for him: a company buys $5,000 of supplies on credit. The draft has a journal entry table with Account, Debit, and Credit columns, three questions for students, and an answer key.",
    "He copied the reply into a new Word document. The table collapsed into plain lines of text, and the answer key now runs straight into the student questions.",
    "He saved the file as “Document1” on his desktop.",
    "He plans to post the problem for students next week."
   ],
   "stages": [
    {
     "name": "Fix the file",
     "prompt": "What should the instructor do first?",
     "quote": false,
     "options": [
      "Share it with students as is, since the version in the chat looked right.",
      "Ask the AI to promise that future copies will keep the table formatting.",
      "Fix the table, move the answer key to its own file, then reopen it."
     ],
     "answer": 2,
     "feedback": [
      "The saved file is what students get, and it has two known problems.",
      "A promise doesn't fix this file or check the next one.",
      "This fixes what broke and keeps answers out of the student version. Reopening confirms the fix."
     ]
    },
    {
     "name": "Name and place",
     "prompt": "Where and how should the file be saved?",
     "quote": false,
     "options": [
      "In the Workflow Kit folder, named supplies-on-credit-problem-v2-reviewed.",
      "Keep it as Document1 on the desktop, where he'll see it every time he logs in.",
      "In Downloads, named “final,” so everyone knows it's the finished version."
     ],
     "answer": 0,
     "feedback": [
      "The name shows the task, version, and status, in the folder he'll use in Module 6.",
      "“Document1” says nothing about the task, version, or status, and the desktop isn't the course folder.",
      "“Final” hides the version history and doesn't show what was reviewed."
     ]
    },
    {
     "name": "Ready for students?",
     "prompt": "Once the file reopens correctly, is it ready for students?",
     "quote": false,
     "options": [
      "Yes. If it saves and reopens correctly, the content is ready to share.",
      "Not yet. The file works, but the content still needs a review.",
      "Yes, as long as the AI double-checks the numbers before it's shared."
     ],
     "answer": 1,
     "feedback": [
      "A file that saves correctly still needs content worth teaching.",
      "The file check is done. Reviewing the content comes next, in Module 6.",
      "The AI's check isn't the instructor's review of the content."
     ]
    }
   ],
   "notePrompt": "In one or two sentences: what would you change or keep, and why?",
   "example": "I'd rebuild the journal entry table, put the answer key in its own file, and save both in my Workflow Kit folder with clear names. Before posting, I'd review the content itself."
  }
 ]
};
