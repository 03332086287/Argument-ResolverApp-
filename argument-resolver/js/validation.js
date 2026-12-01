/* NFR-4 / alternative flow: trim whitespace, report each missing required value. */
window.AR_VALIDATION=(function(){
 const clean=v=>(v||"").trim();
 function step1(topic,description){const e={};if(!clean(topic))e.topic="Please add a topic so we can begin.";if(!clean(description))e.description="Please describe the disagreement before continuing.";return e;}
 function step2(emotions){return emotions.length?{}:{emotions:"Please select at least one emotion."};}
 function step3(answers,questions){const e={};questions.forEach(q=>{if(!clean(answers[q.id]))e[q.id]="Please answer this reflection question.";});return e;}
 function step4(chosenId){return chosenId?{}:{solution:"Please choose one compromise before viewing the summary."};}
 function hasErrors(e){return Object.keys(e).length>0;}
 return{clean,step1,step2,step3,step4,hasErrors};
})();