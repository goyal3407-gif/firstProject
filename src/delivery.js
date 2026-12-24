import {COMPANY as C} from './config.js';
export const validPhone = s => typeof s==='string' && /^\+?[\d ()-]+$/.test(s.trim()) && /^\d{8,15}$/.test(s.replace(/\D/g,''));
export const validText = (s,min=2) => typeof s==='string' && s.trim().length>=min&&s.trim().length<=4000;
export const emailReady = support => Boolean(C.liveMode && C.name && C.emailjs.serviceId && C.emailjs.publicKey && (support?C.emailjs.supportTemplateId:C.emailjs.quoteTemplateId));
export async function sendEmail(message,support=false){
 if(!emailReady(support))throw Error('Email not configured');
 if(!validText(message,2))throw Error('Invalid request content');
 const r=await fetch('https://api.emailjs.com/api/v1.0/email/send',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({service_id:C.emailjs.serviceId,template_id:support?C.emailjs.supportTemplateId:C.emailjs.quoteTemplateId,user_id:C.emailjs.publicKey,template_params:{message}}),signal:AbortSignal.timeout(15000)});
 if(!r.ok)throw Error('Email provider rejected request');
}
export function whatsappUrl(number,message){return /^[1-9]\d{7,14}$/.test(number)?'https://wa.me/'+number+'?text='+encodeURIComponent(message):null;}
const bounded=(v,max)=>Number.isFinite(Number(v))?Math.min(max,Math.max(0,Number(v))):0;
export const estimateArea=(a,b,w=0)=>bounded(a,10000)*bounded(b,10000)*(1+bounded(w,30)/100);
