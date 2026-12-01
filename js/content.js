/* Editable content only. FR-2, FR-3, FR-4, section 6. */
window.AR_CONTENT={
 disclaimer:"This tool is a communication aid for everyday disagreements. It is not professional counselling or emergency support, and it cannot judge who is right or guarantee a resolution. If you or someone else is in danger, contact local emergency services.",
 emotions:["Frustrated","Angry","Hurt","Sad","Anxious","Disappointed","Misunderstood","Ignored","Confused","Tired","Worried","Calm"],
 emotionFamilies:{Frustrated:"heated",Angry:"heated",Hurt:"hurt",Sad:"hurt",Disappointed:"hurt",Ignored:"hurt",Misunderstood:"hurt",Anxious:"worried",Worried:"worried",Confused:"worried",Tired:"drained",Calm:"steady"},
 questions:[
  {id:"ownFeel",group:"Your feelings",label:"What feels most important to you in this disagreement?"},
  {id:"ownNeed",group:"Your feelings",label:"What would feel fair or helpful to you as a next step?"},
  {id:"otherNeed",group:"The other person's perspective",label:"What do you think matters most to the other person here?"},
  {id:"otherConcern",group:"The other person's perspective",label:"What concern or need might the other person want you to understand?"}
 ],
 templates:[
  {id:"pause",title:"Take a short pause, then return",text:"Agree on a short break before discussing {topic} again, then come back at a specific time when both people are ready to listen.",families:["heated","hurt","drained"],themes:["communication","general"]},
  {id:"turns",title:"Take turns without interrupting",text:"For {topic}, give each person equal uninterrupted time to explain what matters and what outcome they can accept.",families:["heated","hurt","worried"],themes:["communication","plans","general"]},
  {id:"split",title:"Split the responsibility fairly",text:"List the parts of {topic} that need doing and divide them in a way both people can review and adjust.",families:["hurt","drained"],themes:["chores","money","plans"]},
  {id:"trial",title:"Try one approach for a short trial",text:"Choose one reasonable approach to {topic} for a trial week, then check in and decide together what to keep or change.",families:["worried","steady"],themes:["plans","chores","time","general"]},
  {id:"overlap",title:"Find the overlap",text:"Write down what each person needs around {topic}, identify the shared priorities, and build the next step around that overlap.",families:["hurt","worried","steady"],themes:["general","plans","communication"]},
  {id:"plan",title:"Agree on a clear plan and check-in",text:"Set a specific next step for {topic}, decide who will do what, and choose a time to check whether the plan still feels fair.",families:["worried","steady","drained"],themes:["time","chores","plans","money"]},
  {id:"budget",title:"Set a shared limit",text:"For {topic}, agree on a limit both people can live with and decide together how exceptions will be handled.",families:["worried","heated"],themes:["money"]},
  {id:"schedule",title:"Make room for both schedules",text:"Compare the time constraints around {topic} and choose a schedule that protects one important need for each person.",families:["frustrated","drained","worried"],themes:["time","plans"]},
  {id:"choice",title:"Separate must-haves from preferences",text:"For {topic}, each person names one must-have and one preference, then trade on the preferences rather than the essentials.",families:["steady","worried"],themes:["plans","general"]},
  {id:"space",title:"Set a respectful boundary",text:"Agree on a clear boundary around {topic} that gives each person reasonable space while keeping communication open.",families:["hurt","heated"],themes:["space","communication"]},
  {id:"message",title:"Restate what you heard",text:"Before proposing a fix for {topic}, each person briefly restates the other's main concern and checks that they understood it correctly.",families:["hurt","heated","worried"],themes:["communication","general"]}
 ]
};