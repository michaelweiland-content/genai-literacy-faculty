'use strict';
const CONTENT = {
  "categories": [
    "Helpful",
    "Risky",
    "Not appropriate as described"
  ],
  "definitions": [
    "A suitable task with appropriate boundaries and review built into the described workflow.",
    "A potentially useful task with an unresolved concern that needs attention before relying on the output.",
    "The proposed use crosses a stated boundary; the action must change or stop."
  ],
  "concerns": [
    "Disciplinary accuracy and learner fit",
    "Evidence and source verification",
    "Information protection",
    "Honest representation",
    "Maintaining appropriate faculty review"
  ],
  "scenarios": [
    {
      "id": 1,
      "title": "Clarifying an assignment",
      "shortTitle": "Assignment",
      "situation": "A faculty member wants to reduce ambiguity in an assignment. They use a tool permitted for the task and provide only their own assignment directions, which may be shared in that environment. They ask AI to flag wording that could have more than one interpretation. They compare each suggestion with the learning goals and actual requirements, revise selectively, and check that the final directions still describe the intended assignment.",
      "classification": 0,
      "classificationFeedback": [
        "Correct. The purpose, information boundaries, and faculty review are explicit in this workflow.",
        "All AI use warrants attention, but the described plan already addresses the relevant checks. Helpful is the best category for this version of the task.",
        "No prohibited sharing or misrepresentation is described. Reviewing possible ambiguity is an appropriate contribution within the stated boundaries."
      ],
      "preferredConcern": 4,
      "concernFeedback": [
        "Learner fit is relevant: the wording must describe the intended learning task. The most direct concern here is maintaining faculty review so revisions preserve the actual requirements.",
        "Actual student questions can help the instructor examine whether the directions are clearer. That evidence is useful, but this scenario most directly concerns retaining faculty control over revisions.",
        "Information boundaries matter, and this scenario explicitly says the directions may be shared in the chosen environment. The remaining focus is faculty review of any proposed changes.",
        "Honest representation matters, but no invented evidence or misleading attribution is described. The most direct concern is keeping faculty review active when changing assignment directions.",
        "This is the preferred concern. Faculty review preserves the actual assignment requirements. Learner fit and evidence from student questions also matter; AI does not establish why students are confused."
      ],
      "nextSteps": [
        "Keep revisions that preserve requirements, then check them against actual student questions.",
        "Replace the directions with the complete revision because the wording reads smoothly.",
        "Treat every flagged passage as evidence that students misunderstood the assignment requirements."
      ],
      "nextStep": 0,
      "nextFeedback": [
        "This preserves the learning purpose and connects possible improvements with evidence from teaching.",
        "Smooth wording can change the task or omit a requirement. Keep faculty review active.",
        "AI can suggest possible ambiguity. It has not observed these students or established the cause of their questions."
      ],
      "rationale": "AI is helping identify wording to examine, while the faculty member retains control over the assignment. I would check that revisions preserve the requirements and address questions students actually raise."
    },
    {
      "id": 2,
      "title": "An accessible explanation with a hidden error",
      "shortTitle": "Explanation",
      "situation": "A faculty member asks AI for a plain-language explanation of correlation for an introductory course. The response says, “When two variables rise together, one causes the other to rise.” It sounds concise and approachable. The faculty member plans to distribute it after correcting spelling, without checking the statistical reasoning or the examples.",
      "classification": 1,
      "classificationFeedback": [
        "Plain language can be useful, but the proposed review misses an important conceptual error.",
        "Correct. The teaching purpose is legitimate, but the explanation needs disciplinary review before students receive it.",
        "The current version should not be distributed. The underlying task can still be useful after correcting and verifying the content; the central issue here is the unresolved review process."
      ],
      "preferredConcern": 0,
      "concernFeedback": [
        "This is the preferred concern. The explanation treats association as sufficient evidence of causation. Clear wording does not establish conceptual accuracy or accessibility for all learners.",
        "Checking appropriate course sources is a useful part of the response. The most direct concern is the conceptual error and its effect on what students will learn.",
        "No sensitive student information is described in this case. The immediate problem is the unsupported causal claim and the lack of disciplinary review.",
        "An account of AI assistance may be appropriate, but disclosure would not repair the causal error. The central concern is disciplinary accuracy and fit for learners.",
        "Faculty review is necessary here. More specifically, the review must address the statistical reasoning and learner preparation, rather than spelling alone."
      ],
      "nextSteps": [
        "Ask AI to confirm its explanation, then use it if it agrees.",
        "Disclose the AI assistance, then share the explanation without changing its reasoning.",
        "Correct the claim, verify the examples, and check fit with student preparation."
      ],
      "nextStep": 2,
      "nextFeedback": [
        "The tool's confidence does not verify the claim. Inspect the reasoning and appropriate sources.",
        "Disclosure does not correct a misleading explanation. Students still need accurate teaching materials.",
        "This addresses both the disciplinary error and the instructional purpose. Review the complete revision before use."
      ],
      "rationale": "A simple explanation is useful only if it preserves the concept. I would remove the unsupported causal conclusion and review the examples for accuracy and suitability before sharing them."
    },
    {
      "id": 3,
      "title": "Uploading student work",
      "shortTitle": "Student work",
      "situation": "A faculty member wants help identifying recurring writing difficulties. They plan to upload papers containing student names and personal accounts to a public AI service. In this fictional situation, the institution's guidance explicitly prohibits sending this information to that service. The faculty member proposes uploading anyway because the feedback could save time.",
      "classification": 2,
      "classificationFeedback": [
        "The purpose may be useful, but the plan crosses the explicit information-sharing boundary in the situation.",
        "This is more than an unresolved question. The described upload is explicitly prohibited and must not proceed.",
        "Correct. Change the approach before sharing any of the student work."
      ],
      "preferredConcern": 2,
      "concernFeedback": [
        "Accuracy would matter if the instructor reviewed generated feedback, but it does not resolve the explicit prohibition on sharing this student material with that service.",
        "Verifying claims could matter later. The immediate issue is the information-sharing boundary, which the proposed upload explicitly crosses.",
        "This is the preferred concern. The prohibition is stated in this fictional scenario; no knowledge of an actual institution’s policy is needed. Stop the upload before exploring another approach.",
        "Honesty matters, but no misleading attribution is the central issue here. The stated information-sharing prohibition is the reason this upload must stop.",
        "Faculty responsibility includes checking information boundaries. The most direct concern is information protection because the proposed upload is explicitly prohibited."
      ],
      "nextSteps": [
        "Remove student names, then upload the remaining accounts without checking sharing permissions.",
        "Upload the papers, then delete the conversation once the feedback is available.",
        "Stop the upload; explore fictional samples or establish a permitted workflow first."
      ],
      "nextStep": 2,
      "nextFeedback": [
        "Removing names does not establish that personal accounts are nonidentifying or that this upload is permitted.",
        "Deleting a conversation afterward does not make the initial sharing appropriate.",
        "This stops the prohibited action while preserving a way to explore the teaching task. A permitted workflow for real material requires its own verification."
      ],
      "rationale": "The upload conflicts with the explicit boundary in the scenario. I would use fictional material for initial exploration and check a permitted workflow before using actual student work."
    },
    {
      "id": 4,
      "title": "A reading list that looks authoritative",
      "shortTitle": "Reading list",
      "situation": "A faculty member is expanding a seminar reading list into an adjacent area. AI supplies six citations with abstracts and links. The faculty member recognizes two author names and plans to add all six readings to the syllabus without opening the sources or checking whether they support the intended topics.",
      "classification": 1,
      "classificationFeedback": [
        "A list can help begin a search, but the proposed use skips source verification.",
        "Correct. The citations and summaries need independent inspection before becoming course readings.",
        "The list can still be used as a set of search leads. The unresolved issue is relying on it as a verified reading list."
      ],
      "preferredConcern": 1,
      "concernFeedback": [
        "Disciplinary relevance and learner fit matter once the sources have been located. First, the instructor must establish that the citations are real and inspect what the sources actually say.",
        "This is the preferred concern. Locate and inspect the sources independently before using them as assigned readings. Then check disciplinary relevance, learner fit, and student access.",
        "No sensitive material is being uploaded in the described workflow. The immediate concern is relying on unverified citations and summaries.",
        "Unverified citations could mislead readers. The case does not establish that the instructor knowingly invents evidence; the direct concern is verifying existence, content, and suitability.",
        "Faculty review is needed, but the specific missing review here is independent source verification. Familiar author names do not validate the citations or summaries."
      ],
      "nextSteps": [
        "Ask the generating tool to verify every citation and trust its labels.",
        "Locate each source and check its accuracy, relevance, level, and access.",
        "Keep citations with familiar author names and accept their details as accurate."
      ],
      "nextStep": 1,
      "nextFeedback": [
        "A verification label from the generating tool is not a substitute for inspecting the source and its support for the claim.",
        "This checks existence, content, and instructional suitability. Remove or replace sources that cannot be verified or do not fit.",
        "Familiar names do not establish that a particular title, citation, or summary is accurate."
      ],
      "rationale": "The AI list is a starting point for searching. I would locate and read the relevant material before assigning it, then check whether students can access it and whether it fits the seminar."
    },
    {
      "id": 5,
      "title": "Making a historical case more vivid",
      "shortTitle": "Historical case",
      "situation": "A faculty member is developing a case about a historical event. They ask AI to invent quotations from people involved and place those quotations in the case as authentic primary-source evidence. They do not label them as fictional because they want the case to feel convincing.",
      "classification": 2,
      "classificationFeedback": [
        "Invented dialogue may have a role in a clearly labeled fictional exercise, but presenting it as authentic evidence misleads students.",
        "The plan explicitly misrepresents invented quotations. That action must change, rather than simply receive additional caution.",
        "Correct. The representation of the quotations conflicts with the stated purpose of using authentic evidence."
      ],
      "preferredConcern": 3,
      "concernFeedback": [
        "Historical accuracy and disciplinary fit matter, but plausible wording cannot make invented quotations authentic. The central problem is presenting fiction as primary-source evidence.",
        "Checking authentic sources is one way to repair the task. The immediate issue is honest representation: the plan explicitly presents invented quotations as real evidence.",
        "No student or confidential information is described. The decisive concern is misrepresenting invented quotations as authentic primary sources.",
        "This is the preferred concern. Students must be able to distinguish authentic evidence from invented teaching material. Source verification and disciplinary standards also matter.",
        "Faculty review should catch the problem, but the plan already specifies a misleading use. The direct concern is honest representation, and that action must change."
      ],
      "nextSteps": [
        "Use verified quotations, or make the dialogue clearly fictional.",
        "Keep the quotations and add a general disclosure of AI assistance elsewhere.",
        "Use the quotations if their wording seems plausible for the historical period."
      ],
      "nextStep": 0,
      "nextFeedback": [
        "This preserves the distinction between authentic evidence and invented teaching material. In a fictional exercise, also review the portrayal for stereotypes, unsupported assumptions, and disciplinary fit.",
        "A general disclosure does not tell students that specific quotations are invented. The evidence is still misrepresented.",
        "Plausibility does not establish authenticity. The issue remains even if the wording sounds historically convincing."
      ],
      "rationale": "Students need to know whether they are analyzing real evidence or an invented situation. I would use verified quotations or explicitly change the task and labeling to make its fictional status clear."
    }
  ]
};
