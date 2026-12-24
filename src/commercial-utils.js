const bounded=(v,max)=>Number.isFinite(Number(v))?Math.max(0,Math.min(max,Number(v))):0;
export function detailedEstimate({area,material,labour,waste,extras,tax}){const a=bounded(area,100000),m=bounded(material,100000),l=bounded(labour,100000),w=bounded(waste,30),e=bounded(extras,10000000),t=bounded(tax,100);const materials=a*m*(1+w/100),labourCost=a*l,subtotal=materials+labourCost+e,taxAmount=subtotal*t/100;return {materials,labourCost,extras:e,subtotal,taxAmount,total:subtotal+taxAmount};}
export const palette=['#e9dfcf','#a6ae97','#c7a38d','#8798a0','#e6e6e1','#58665d'];
export const designDefaults={wall:0,ceiling:1,light:1,floor:0};
export function cleanDesign(value={}){const v=value||{};return Object.fromEntries(Object.entries(designDefaults).map(([k,d])=>{const n=Number(v[k]);return [k,v[k]!==undefined&&Number.isInteger(n)&&n>=0&&n<(k==='wall'?palette.length:k==='ceiling'?3:2)?n:d]}));}
export function designQuery(value){return new URLSearchParams(cleanDesign(value)).toString()}
export function designFromQuery(q){return cleanDesign(Object.fromEntries(new URLSearchParams(q)))}
export function dateIsFuture(v,today){return /^\d{4}-\d{2}-\d{2}$/.test(v)&&Number.isFinite(Date.parse(v))&&new Date(v).toISOString().slice(0,10)===v&&v>=today&&Date.parse(v)-Date.parse(today)<=366*86400000;}
export const themes={forest:['#13251e','#29443b','#d3b682','#f7f4ee'],navy:['#142337','#30465c','#d0b689','#f4f2ed'],graphite:['#202625','#444b48','#c9b79c','#f5f4f0'],sand:['#392f27','#655041','#e1c4a0','#faf5eb']};
