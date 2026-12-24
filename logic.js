(function(root){
function calc(event){const purchases=event.purchases||[],guests=event.guests||[],tasks=event.tasks||[];const total=purchases.reduce((s,p)=>s+Math.round(Number(p.cost||0)*100),0)/100;const actual=purchases.filter(p=>p.done).reduce((s,p)=>s+Math.round(Number(p.cost||0)*100),0)/100;const confirmed=guests.filter(g=>g.status==='yes').length;return {total,actual,confirmed,people:confirmed+1,perPerson:total/(confirmed+1),done:tasks.filter(t=>t.done).length,taskCount:tasks.length,bought:purchases.filter(p=>p.done).length,purchaseCount:purchases.length};}
function removeGuest(event,id){event.guests=event.guests.filter(g=>g.id!==id);for(const row of [...event.tasks,...event.purchases])if(row.owner===id)row.owner='';return event;}
function validCost(v){return v!==''&&Number.isFinite(Number(v))&&Number(v)>=0&&Number(v)<=1e7;}
const api={calc,removeGuest,validCost};if(typeof module!=='undefined')module.exports=api;else root.GatherlyLogic=api;
})(typeof window!=='undefined'?window:globalThis);
