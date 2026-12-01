/* NFR-6: one in-memory state object. No storage APIs are used. */
window.AR_STATE=(function(){
 const blank=()=>({disagreement:{topic:"",description:""},reflection:{emotions:[],answers:{}},solution:{suggestions:[],chosenId:null}});
 let appState=blank();
 function getState(){return JSON.parse(JSON.stringify(appState));}
 function setDisagreement(topic,description){appState.disagreement={topic,description};}
 function setEmotions(emotions){appState.reflection.emotions=[...emotions];}
 function setAnswer(id,value){appState.reflection.answers[id]=value;}
 function setSuggestions(items){appState.solution.suggestions=items.map(x=>({...x}));if(!items.some(x=>x.id===appState.solution.chosenId))appState.solution.chosenId=null;}
 function chooseSolution(id){appState.solution.chosenId=id;}
 function reset(){appState=blank();}
 return{getState,setDisagreement,setEmotions,setAnswer,setSuggestions,chooseSolution,reset};
})();