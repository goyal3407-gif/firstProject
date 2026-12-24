export const inRange=(v,min,max)=>v!==null&&v!==undefined&&String(v).trim()!==''&&Number.isFinite(Number(v))&&Number(v)>=min&&Number(v)<=max;
export const dimensionsValid=(a,b)=>inRange(a,.1,100)&&inRange(b,.1,100);
export const budgetValid=(a,m,l,w)=>inRange(a,.1,10000)&&inRange(m,0,5000)&&inRange(l,0,5000)&&inRange(w,0,30);
export const detailedBudgetValid=v=>budgetValid(v.area,v.material,v.labour,v.waste)&&inRange(v.extras,0,1000000)&&inRange(v.tax,0,100);
