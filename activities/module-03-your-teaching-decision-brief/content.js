'use strict';
const CONTENT = {
 tools: ["ChatGPT Edu","Google Gemini","Copilot Chat","Claude","Another eligible AI tool"],
 sources: ["My own teaching need from Module 2","A provided teaching case"],
 cases: [{"title": "Familiar company, unfamiliar industry", "facts": ["An introductory business strategy course. Students should compare two strategic options using a stated criterion and relevant case evidence.", "In 12 paired practice responses, 9 students justify the comparison for a familiar consumer company and 4 do so for an unfamiliar industrial supplier.", "The supplier case also uses longer sentences and more industry terms. Both use the same criterion, but the tasks differ in more than familiarity."], "constraints": ["Ten minutes for a follow-up practice.", "No required software or substantial grading can be added.", "Shareable instructor-authored cases can be used.", "No evidence yet establishes why performance differs."], "starter": "Here's a teaching situation I want to think through. In an introductory business strategy course, students are supposed to compare two strategic options using a stated criterion and evidence from a case. In a recent practice, 9 of 12 students did this well for a familiar consumer company, but only 4 did for an unfamiliar industrial supplier. The supplier case also had longer sentences and more industry terms, so it's not clear what's causing the drop. There are ten minutes for a follow-up activity, with no new software or significant grading. Before changing anything, help me think through possible explanations. Start by asking me one question."}, {"title": "More discussion, or stronger analysis?", "facts": ["An asynchronous marketing course. Students should support a recommendation with a specific figure from a case and explain the connection.", "In a fictional set of ten discussion responses, eight state a recommendation and four explain how a cited figure supports it.", "The instructor has not yet determined whether students need a clearer model, more practice, or more explicit expectations."], "constraints": ["Students cannot be required to attend a live meeting.", "An existing practice task can be replaced; no more than about fifteen minutes of student work or significant grading can be added.", "Only shareable instructor-authored descriptions are used in AI conversation; actual student posts are reviewed locally."], "starter": "Here's a teaching situation I want to think through. In an asynchronous marketing course, students should support a recommendation with a specific figure from a case and explain how that figure supports it. In ten recent discussion posts, eight made a recommendation, but only four explained how their figure supported it. It's not clear whether students need a clearer model, more practice, or clearer expectations. A live meeting can't be required, and any change has to replace an existing task and add no more than about fifteen minutes of student work. Before changing anything, help me think through possible explanations. Start by asking me one question."}],
 caseCheck: "I showed my own AI exchanges about the case.",
 continuity: ["Yes, I continued it","No, I started a new one"],
 decisions: ["Try","Adapt","Investigate first","Defer","Reject"],
 exampleOpening: "Let's keep working on my teaching need: [what students should be able to do]. So far I've noticed [what you've observed]. Before I change anything, help me think through possible explanations and what else I'd need to know. Start by asking me one question.",
 criteria: [
  ["Learning goal","What would students practice, and does it match the outcome?"],
  ["Learner preparation","What does it assume students already know?"],
  ["Access","Could participation, technology, or timing create a barrier?"],
  ["Student workload","What would students do in the time available?"],
  ["Faculty workload","What preparation or feedback would you provide?"],
  ["Evidence and tradeoffs","What would it show you, and what would you give up?"]
 ],
 steps: ["Starting point","Learning need","Explanations","Compare approaches","Provisional decision","Check and evaluate","AI contribution","Review and complete"],
 checks: [
  ["Actual continuation","I named the AI chat tool and showed new exchanges since Module 2."],
  ["Clear learning purpose","I stated a specific learning need and its constraints."],
  ["Evidence discipline","Observations, AI suggestions, and decisions stay separate."],
  ["Alternatives considered","I considered two explanations and two approaches."],
  ["Contextual fit","Preparation, access, and workload shaped my comparison."],
  ["Explainable choice","I stated a provisional decision and a tradeoff in my own words."],
  ["Evaluation plan","I named learner work to examine and a reason to reconsider."]
 ]
};
