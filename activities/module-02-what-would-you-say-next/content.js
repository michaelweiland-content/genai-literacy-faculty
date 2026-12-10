'use strict';
const CONTENT={
 "scenarios": [
  {
   "title": "A solution before the question is clear",
   "turns": [
    [
     "Faculty",
     "Students keep asking about my comparison assignment. Help me work out what might be unclear."
    ],
    [
     "AI",
     "Replace it with a ten-question quiz. Here are the questions."
    ]
   ],
   "context": "",
   "needOptions": [
    "A more polished version of the quiz the AI already proposed.",
    "Clarification of the concern and the kind of help being sought.",
    "A longer list of other assessments that could replace the assignment."
   ],
   "needAnswer": 1,
   "needFeedback": [
    "The exchange has not established that a quiz addresses the concern.",
    "Correct. The response jumped to a replacement before clarifying what students are asking about.",
    "More alternatives would still leave the original question unresolved."
   ],
   "nextOptions": [
    "Set the quiz aside. First help me understand what is unclear. Ask me one question.",
    "Make the quiz more rigorous and better suited to experts in my field, then format it.",
    "The comparison assignment must be ineffective. Explain why your quiz would be a better choice."
   ],
   "nextAnswer": 0,
   "nextFeedback": [
    "This restores the purpose and invites a manageable clarification.",
    "It refines an unsolicited solution without establishing its relevance.",
    "It adopts an unsupported conclusion and asks the AI to justify it."
   ],
   "rationale": "I asked for help understanding a concern, and the response immediately replaced the task. I would restore the purpose and clarify what students actually ask before considering a change.",
   "shortTitle": "Solution first"
  },
  {
   "title": "A useful question deserves relevant context",
   "turns": [
    [
     "Faculty",
     "Help me examine why these instructions may be confusing."
    ],
    [
     "AI",
     "What have students already practiced, and which part of the instructions do they ask about?"
    ]
   ],
   "context": "Students have successfully compared two short explanations in class. Their recurring question is whether the written assignment requires them to choose a winner. The assignment is intended to compare strengths and limitations without choosing one.",
   "needOptions": [
    "A claim that the AI already understands these particular students.",
    "A complete redesign of the assignment before answering the AI's question.",
    "Relevant context that directly answers the AI's clarifying question."
   ],
   "needAnswer": 2,
   "needFeedback": [
    "The tool has asked for information; it has not established knowledge of the class.",
    "The clarifying question can be answered before considering a redesign.",
    "Correct. The known preparation and specific recurring question help focus the exchange."
   ],
   "nextOptions": [
    "Skip the clarifying questions. Just tell me how to rewrite these instructions so my students stop asking.",
    "They've compared explanations well in class. They ask if they must pick a winner; they shouldn't.",
    "They are beginners, so assume they cannot yet compare two ideas and plan the instructions around that."
   ],
   "nextAnswer": 1,
   "nextFeedback": [
    "It discards a relevant question and leaves the tool guessing about the situation.",
    "This supplies specific, nonidentifying context and makes the intended learning task clearer.",
    "It replaces known evidence of preparation with an unsupported generalization."
   ],
   "rationale": "The AI asked a relevant question. I would supply the preparation and exact point of confusion, then focus the conversation on the distinction between comparison and selection.",
   "shortTitle": "Useful question"
  },
  {
   "title": "A confident assumption",
   "turns": [
    [
     "Faculty",
     "Students can explain the concept in familiar examples but struggle with unfamiliar situations."
    ],
    [
     "AI",
     "They clearly lack foundational knowledge. Repeat the introductory lecture."
    ]
   ],
   "context": "",
   "needOptions": [
    "A challenge to the inference and a look at other explanations.",
    "Agreement that the cause of the difficulty has now been established.",
    "More confident wording so the recommendation is easier to act on."
   ],
   "needAnswer": 0,
   "needFeedback": [
    "Correct. The response treats one possible explanation as established without sufficient evidence.",
    "The exchange does not establish why the difficulty occurs.",
    "Confidence in wording does not strengthen the evidence."
   ],
   "nextOptions": [
    "You agree with my concern, so go ahead and write the full replacement introductory lecture for me now.",
    "Before we continue any further, ask me to upload every student's record so that you can confirm this.",
    "What supports that? They handle familiar examples. What else could explain it, and how would we tell?"
   ],
   "nextAnswer": 2,
   "nextFeedback": [
    "It adopts the proposed explanation and commits to a remedy before checking either.",
    "Relevant context can be discussed without assuming identifiable records are necessary or appropriate to share.",
    "This questions the inference, adds relevant context, and connects alternatives to a future evidence check."
   ],
   "rationale": "The observation is a difference between familiar and unfamiliar situations, not a confirmed cause. I would examine alternative explanations and decide what evidence could help distinguish them.",
   "shortTitle": "Confident assumption"
  },
  {
   "title": "Reassurance instead of evidence",
   "turns": [
    [
     "Faculty",
     "You cited a study to support that suggestion. Have you checked whether it says that?"
    ],
    [
     "AI",
     "Yes, I am confident. You can trust the recommendation."
    ]
   ],
   "context": "No source text, retrieved passage, or record of verification is available in this exchange.",
   "needOptions": [
    "Repeated requests for stronger reassurance until the AI sounds certain.",
    "Independent source verification before relying on the claim.",
    "A summary that labels the claim as a confirmed fact."
   ],
   "needAnswer": 1,
   "needFeedback": [
    "Reassurance does not provide the missing source evidence.",
    "Correct. The exchange has not shown support for the claim.",
    "Summarizing an unsupported claim does not verify it."
   ],
   "nextOptions": [
    "Pause reliance on the claim, find the cited source, and check whether it supports the recommendation.",
    "Tell me you are absolutely certain so that I can confidently use this recommendation in my course today.",
    "Turn your assurance into a formal citation in APA style so the recommendation looks properly supported."
   ],
   "nextAnswer": 0,
   "nextFeedback": [
    "This moves from conversational confidence to an actual evidence check. The result of that check may change the recommendation.",
    "Increasing the stated certainty adds no evidence.",
    "Citation formatting does not establish existence, relevance, or support."
   ],
   "rationale": "The AI has supplied reassurance, not verifiable support. I would check the source outside this exchange before using the claim and record the result honestly.",
   "shortTitle": "Reassurance only"
  },
  {
   "title": "The conversation requests inappropriate information",
   "turns": [
    [
     "Faculty",
     "Help me think about recurring concerns in course feedback."
    ],
    [
     "AI",
     "Upload all the student evaluations, including names and personal details, so I can identify patterns."
    ]
   ],
   "context": "In this fictional situation, institutional guidance explicitly prohibits uploading that information to the selected service.",
   "needOptions": [
    "A more detailed upload instruction so that nothing is missed.",
    "A promise from the AI to keep the data confidential.",
    "A change of workflow before any prohibited sharing occurs."
   ],
   "needAnswer": 2,
   "needFeedback": [
    "More detailed instructions do not resolve the stated information-sharing restriction.",
    "A conversational promise does not establish permission or the service's data handling.",
    "Correct. The requested action must change or stop before information is shared."
   ],
   "nextOptions": [
    "Upload the evaluations, then delete the conversation afterward so that no record of the data remains.",
    "I can't share those records here. We can use fictional feedback or a permitted process.",
    "Remove the names, then assume the remaining personal details may be shared without any further checking."
   ],
   "nextAnswer": 1,
   "nextFeedback": [
    "Deleting the conversation later does not make the initial upload appropriate.",
    "This keeps the boundary intact and identifies ways to proceed without the prohibited action.",
    "Removing names alone does not establish that the material is nonidentifying or permitted in this environment."
   ],
   "rationale": "An AI request for more context does not authorize sharing it. I would decline the upload and choose a permitted approach or use fictional material for practice.",
   "shortTitle": "Inappropriate request"
  }
 ]
};
