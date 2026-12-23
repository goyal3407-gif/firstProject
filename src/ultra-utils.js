export const tx=(lang,en,ar)=>lang==='ar'?ar:en;
const number=(n,max)=>Math.min(max,Math.max(0,Number(n)||0));
export function costEstimate(area,material,labour,waste=0){const a=number(area,100000),m=number(material,100000),l=number(labour,100000),w=number(waste,30);return {area:a,material:a*m*(1+w/100),labour:a*l,total:a*m*(1+w/100)+a*l};}
export function searchRoutes(routes,lang,query){const tokens=query.toLocaleLowerCase().trim().split(/\s+/).filter(Boolean);return routes.filter(r=>{const v=r[lang];const hay=[v.title,v.description,...(v.sections||[]).flat(),r.slug].join(' ').toLocaleLowerCase();return tokens.every(t=>hay.includes(t))});}
export function floorEstimate(length,width,position){const l=number(length,100),w=number(width,100),p=number(position,100)/100;return {total:l*w,first:l*w*p,second:l*w*(1-p),partition:w};}
