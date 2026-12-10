'use strict';
const workedExample = {
  "case": {
    "title": "Contrasting pricing scenarios for an introductory course",
    "paragraphs": [
      "In a fictional introductory marketing course, students can calculate revenue but often assume that a lower price always means more profit. The instructor wants two short, contrasting pricing scenarios for a ten-minute discussion. Students have not yet studied price elasticity.",
      "The instructor plans to paste several actual student answers into an AI chat after deleting the names. The tool’s suitability for that information has not been checked. The request will be: “Create two engaging scenarios and explain the right answers.” The instructor plans to use the drafts if they read clearly, expecting the tool to handle the math.",
      "Consider this sample sentence in a proposed draft: “A coffee shop cut its latte price from $5.00 to $4.00, sold 20% more lattes, and so earned more profit.” This sentence is authored for this exercise; it is not evidence from a study or an actual AI exchange."
    ]
  },
  "questions": [
    {
      "title": "Scope and purpose",
      "prompt": "Which judgment best fits the scope and purpose of this task?",
      "best": 0,
      "options": [
        [
          "Keep the focused task: two short examples addressing one specific student misconception.",
          "Well supported. Two short examples for one misconception give the instructor a manageable task and a clear learning purpose. Keep that scope while revising the information-sharing and review plan. A sensible scope does not make the whole workflow appropriate."
        ],
        [
          "Expand the task: redesign the entire unit to better justify using AI.",
          "Reconsider the scope. A small task can be a useful starting point because the instructor can evaluate it closely. Expanding to a whole unit would add complexity without resolving the information and review concerns. Keep the focused learning goal."
        ],
        [
          "Keep the broad criterion: engaging examples provide sufficient evidence of instructional success.",
          "The intention is useful, but the criterion is incomplete. “Engaging” does not specify what students should learn or what the instructor can check. Keep the goal of showing why a lower price doesn’t always raise profit, and add observable criteria."
        ]
      ]
    },
    {
      "title": "AI contribution and limitations",
      "prompt": "What can the instructor reasonably ask AI to contribute?",
      "best": 1,
      "options": [
        [
          "Provide the profit calculations, leaving the instructor to review only the wording.",
          "This assigns too much authority to the tool. A clear explanation can still contain math errors. AI can propose scenarios and calculations, but the instructor must check the math and suitability for these learners."
        ],
        [
          "Suggest examples and explanations for the instructor to check and adapt.",
          "Well supported. Generating possibilities is a bounded contribution. Treat the scenarios and explanations as drafts: they may contain math errors or assumptions beyond the students’ preparation. The instructor retains the decision about what to use."
        ],
        [
          "Predict the learning gains these examples will produce in this class.",
          "The tool cannot establish that these examples will improve learning in this class merely by generating or approving them. The instructor can judge alignment and accuracy before use, then examine student responses to investigate usefulness."
        ]
      ]
    },
    {
      "title": "Information and boundaries",
      "prompt": "What is the most appropriate information-sharing plan for this task?",
      "best": 2,
      "options": [
        [
          "Share student answers after removing names, without checking the tool’s suitability.",
          "Removing names alone does not establish that sharing is appropriate; the text may still contain identifying or sensitive details. The tool and proposed use also remain unchecked. Actual student work is unnecessary here: a general description of the misconception and invented situations are sufficient to begin."
        ],
        [
          "Share student answers because their use supports a legitimate educational purpose.",
          "An educational purpose does not by itself establish that a particular tool or use is appropriate for the information. For this task, avoid the unnecessary student material, use general context, and check applicable tool and institutional guidance before proceeding."
        ],
        [
          "Use invented scenarios and general context after checking the tool’s guidance.",
          "Well supported. This gives the tool relevant context without the unnecessary student answers. Checking applicable guidance still matters; invented examples do not establish blanket approval for every tool or future use. Resolve any uncertainty before sharing additional materials."
        ]
      ]
    },
    {
      "title": "Expert review and useful results",
      "prompt": "How should the instructor respond to the coffee-shop sentence in the proposed draft?",
      "best": 1,
      "options": [
        [
          "Accept the conclusion because the scenario is described in clear language.",
          "The numbers don’t support the claim. For every 100 lattes sold at $5.00 ($500), the shop now sells 120 at $4.00 ($480). Revenue falls, and profit falls further once the cost of each extra latte is counted. Clear language does not fix a wrong conclusion."
        ],
        [
          "Revise the profit claim and redo the calculation against course concepts.",
          "Well supported. Redo the math: 100 lattes at $5.00 is $500, and 120 at $4.00 is $480. Revenue falls, and profit falls further once the cost of each latte is counted. A useful revised scenario would let students calculate the result and explain why the price cut didn’t pay off. Check terminology and reading demands as well."
        ],
        [
          "Request AI confirmation and accept the conclusion if its explanation sounds convincing.",
          "A second confident response from the same tool is not independent verification. It might help surface questions, but the instructor must redo the calculation and check it against course concepts. The numbers given do not support the profit claim."
        ]
      ]
    },
    {
      "title": "Decide what can move forward",
      "prompt": "Given this specific plan, which next step is best justified?",
      "best": 0,
      "options": [
        [
          "Revise the inputs, success criteria, and review process before using AI.",
          "Well supported. The teaching goal is manageable, but the original information-sharing and review plans are not adequate. Use general context and invented situations, check guidance, specify observable criteria, and verify the drafts before classroom use. This supports a bounded exploration, not automatic approval of the eventual output."
        ],
        [
          "Proceed with the original plan because the examples serve a modest purpose.",
          "Even a modest task needs appropriate information boundaries and review. Unnecessary student information and a misleading profit claim create avoidable problems. Revise the plan before proceeding."
        ],
        [
          "Set AI aside because it cannot guarantee that every example is correct.",
          "Avoiding AI is a valid professional choice, especially when review is impractical or the tool offers little value. In this scenario, however, lack of a guarantee alone does not rule out bounded drafting with expert review. Revising the plan is the best-supported next step if the instructor chooses to explore AI."
        ]
      ]
    }
  ],
  "improved": [
    [
      "Teaching need",
      "Help introductory marketing students see why a lower price doesn’t always raise profit, using two short invented scenarios for a ten-minute discussion. Build on their ability to calculate revenue without assuming they have studied price elasticity."
    ],
    [
      "Possible contribution",
      "Ask AI to suggest contrasting pricing scenarios and possible explanations. Treat both as drafts; the math or assumptions about learners may be wrong."
    ],
    [
      "Useful result",
      "Each scenario should give enough numbers for students to calculate revenue and profit at two prices. At least one should show a price cut that lowers profit, and neither should claim a result its numbers don’t support."
    ],
    [
      "Boundaries",
      "Use a general description of the learning need and invented situations; do not paste student answers. Check applicable tool and institutional guidance before use. Retain decisions about the goal, standards, and classroom use."
    ],
    [
      "Expert review",
      "Redo every calculation by hand and check the reasoning against course concepts. Check terminology and reading demands against student preparation. Reject or revise any scenario whose numbers don’t support its conclusion; use later student responses to examine whether the scenarios helped."
    ]
  ]
};

function exampleComplete(){return state.exampleChecked.every(Boolean);}
function improvedHTML(){return '<p><strong>What changed:</strong> The teaching goal stays. The inputs, success criteria, and review process change.</p>'+workedExample.improved.map(([title,text])=>`<section class="review-item"><h3>${title}</h3><p>${text}</p></section>`).join('');}
function exampleReference(){return state.exampleReviewed?`<details><summary>Revisit the improved example plan</summary>${improvedHTML()}</details>`:'';}
function renderExample(){
 const judged=state.page===8, revised=state.page===9;
 $('screen').innerHTML=`<section class="panel"><p class="step">${revised?'Part 2 of 3 · Improve the plan':'Part 1 of 3 · Examine and judge'}</p><h2 id="heading" tabindex="-1">${revised?'A more appropriate plan':judged?'Judge the proposed use':'Examine a proposed use'}</h2>${revised?improvedHTML():`<div class="case"><h3>${workedExample.case.title}</h3>${workedExample.case.paragraphs.map(t=>`<p>${t}</p>`).join('')}</div>`}${judged?`<p>Choose an answer for each decision and select <strong>Check decision</strong>. Read the explanation before continuing. You may change your choices and check again. These decisions are practice; no numeric score is sent.</p>${workedExample.questions.map((q,i)=>`<fieldset class="decision"><legend>${i+1}. ${q.title}</legend><p id="question-${i}">${q.prompt}</p>${q.options.map(([label],j)=>`<label class="check"><input type="radio" name="decision-${i}" value="${j}" data-question="${i}" aria-describedby="question-${i}" ${state.exampleChoices[i]===j?'checked':''}><span>${label}</span></label>`).join('')}<button class="secondary" data-judge="${i}">Check decision ${i+1}</button><div id="feedback-${i}" class="feedback" role="status" ${state.exampleChecked[i]?'':'hidden'}>${state.exampleChecked[i]?feedbackText(i):''}</div></fieldset>`).join('')}<p id="example-status" role="status"></p>`:''}<div class="actions"><button id="example-back" class="secondary">${revised?'Back to decisions':judged?'Back to the example':'Back'}</button><button id="example-next">${revised?'I reviewed the changes — plan with AI':judged?'See the improved plan':'Judge this use'}</button></div></section>`;
 $('example-back').onclick=()=>go(revised?8:judged?7:0);
 $('example-next').onclick=()=>{if(revised){if(!exampleComplete())return;state.exampleReviewed=true;go(10);}else if(judged){if(exampleComplete())go(9);}else go(8);};
 if(judged){
 document.querySelectorAll('[data-question]').forEach(r=>r.onchange=()=>{const i=Number(r.dataset.question);state.exampleChoices[i]=Number(r.value);state.exampleChecked[i]=false;state.exampleReviewed=false;$('feedback-'+i).hidden=true;persist();updateExampleGate();});
 document.querySelectorAll('[data-judge]').forEach(b=>b.onclick=()=>{const i=Number(b.dataset.judge),box=$('feedback-'+i);box.hidden=false;if(state.exampleChoices[i]===null){box.textContent='Choose an answer before checking this decision.';document.querySelector(`[name="decision-${i}"]`).focus();return;}state.exampleChecked[i]=true;box.innerHTML=feedbackText(i);persist();updateExampleGate();});updateExampleGate();
 }
}
function feedbackText(i){const q=workedExample.questions[i],choice=state.exampleChoices[i];return `<p><strong>${choice===q.best?'Best-supported choice for this scenario.':'Consider the reasoning.'}</strong> ${q.options[choice][1]}</p>`;}
function updateExampleGate(){const n=state.exampleChecked.filter(Boolean).length;$('example-status').textContent=`${n} of 5 decisions checked. ${n===5?'Read the feedback, then examine how the plan changes.':'Check each decision and read its feedback to continue.'}`;$('example-next').disabled=n!==5;}
