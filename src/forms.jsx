import React,{useEffect,useRef,useState} from 'react';
import {texts,services,W,opt} from './content';
import {COMPANY as C} from './config';
import {LIVE,VALID_WHATSAPP,validEmail} from './components';
import {validPhone,validText,emailReady,sendEmail,whatsappUrl} from './delivery.js';
const lbl=(lang,group,value)=>Array.isArray(value)?value.map(v=>lbl(lang,group,v)).join(' / '):opt[group].find(o=>o[0]===value)?.[lang==='en'?1:2]||'—';
const categories=[["quality","Work quality","جودة العمل"],["delay","Schedule / delay","الجدول الزمني"],["billing","Quotation / invoice","عرض السعر / الفاتورة"],["followup","Communication / follow-up","التواصل والمتابعة"],["other","Other feedback","ملاحظات أخرى"]];
const emptyPerson={name:'',phone:'',notes:'',agree:false};
const emptySupport={category:'',ref:'',name:'',phone:'',email:'',message:'',agree:false};
function Field({state,setState,keyName,label,type='text',required=false}){
 const props={value:state[keyName],required,maxLength:type==='textarea'?1000:120,onChange:e=>setState(s=>({...s,[keyName]:e.target.value})),name:keyName};
 const extras=type==='tel'?{inputMode:'tel',autoComplete:'tel'}:type==='email'?{autoComplete:'email'}:keyName==='name'?{autoComplete:'name'}:{};
 return <label className="wizard-field">{label}{type==='textarea'?<textarea rows={4} {...props}/>:<input type={type} {...props} {...extras}/>}</label>;
}
function Consent({state,setState,lang}){return <label className="check"><input type="checkbox" required checked={state.agree} onChange={e=>setState(s=>({...s,agree:e.target.checked}))}/><span>{W[lang].agree}</span></label>}
function Result({msg,lang,isSupport=false}){
 const t=W[lang],ar=lang==='ar',ref=useRef(null),[copied,setCopied]=useState(false),[status,setStatus]=useState('idle'),[copyError,setCopyError]=useState(false),busy=useRef(false);
 useEffect(()=>{setCopied(false);setStatus('idle');ref.current?.scrollIntoView({block:'nearest'})},[msg]);
 const mail=isSupport?C.supportEmail||C.email:C.email;const hasMail=Boolean(C.liveMode&&C.name&&validEmail(mail));const ready=emailReady(isSupport);const wa=C.liveMode&&C.name&&VALID_WHATSAPP?whatsappUrl(C.whatsapp,msg):null;
 async function deliver(){if(busy.current||status==='sent')return;busy.current=true;setStatus('sending');try{await sendEmail(msg,isSupport);setStatus('sent')}catch{setStatus('error')}finally{busy.current=false}}
 function printBrief(){const w=window.open('','_blank');if(!w){setCopyError(true);return;}w.opener=null;const d=w.document;d.title=ar?'ملخص الطلب':'Project request';const h=d.createElement('h1');h.textContent=ar?'ملخص الطلب':'Project request — not a price quote';const pre=d.createElement('pre');pre.textContent=msg;pre.style.whiteSpace='pre-wrap';pre.style.font='16px sans-serif';d.body.dir=ar?'rtl':'ltr';d.body.append(h,pre);w.print();}
 return <div className="wizard-result" ref={ref}><h3>{status==='sent'?(ar?'تم قبول الطلب للإرسال':'Email accepted for delivery'):t.preview}</h3><pre>{msg}</pre><div className="result-actions">
 {ready&&<button className="btn dark" type="button" disabled={status==='sending'||status==='sent'} onClick={deliver}>{status==='sending'?(ar?'جارٍ الإرسال':'Sending…'):status==='sent'?(ar?'تم الإرسال':'Email accepted'):(ar?'إرسال بالبريد':'Send email')}</button>}
 {wa&&<a className="btn whatsapp" href={wa} target="_blank" rel="noopener noreferrer">{ar?'إرسال عبر واتساب':'Open WhatsApp to send'}</a>}
 {hasMail&&<a className="btn secondary" href={'mailto:'+mail+'?subject='+encodeURIComponent(isSupport?t.supportTitle:texts[lang].enquiry)+'&body='+encodeURIComponent(msg)}>{ar?'مسودة البريد':'Open email draft'}</a>}
 <button type="button" className="btn secondary" onClick={async()=>{try{await navigator.clipboard.writeText(msg);setCopied(true);setCopyError(false)}catch{setCopyError(true)}}}>{copied?t.sent:t.copy}</button>{!isSupport&&<button type="button" className="btn secondary" onClick={printBrief}>{ar?'طباعة / PDF':'Print / Save PDF'}</button>}</div>
 <p aria-live="polite">{status==='sent'?(ar?'قبل مزود البريد الطلب. لا يمكن تأكيد وصوله إلى صندوق الوارد.':'Email provider accepted the request; inbox delivery is not guaranteed.'):status==='error'?(ar?'تعذر تأكيد الإرسال. تحقق قبل المحاولة مجدداً.':'Email could not be confirmed. Check before retrying or use the alternative contact route.'):!ready&&!hasMail&&!wa?(isSupport?t.noTicket:t.noSend):''}</p>{copyError&&<p role="alert">{ar?'انسخ النص يدوياً أو اسمح بالنوافذ المنبثقة.':'Copy the text manually or allow the print popup.'}</p>}{wa&&<p>{ar?'اضغط إرسال داخل واتساب لإكمال الطلب.':'Press Send inside WhatsApp to complete delivery.'}</p>}</div>;
}
function Choices({group,lang,answers,setAnswers,onChange}){
 return <fieldset className="choices"><legend>{W[lang].groups[group]}</legend><div className="choice-grid">{opt[group].map(([value,en,ar])=><button type="button" key={value} className="choice focus-visible:outline-2 focus-visible:outline-offset-2" aria-pressed={group===0?answers[0].includes(value):answers[group]===value} onClick={()=>{setAnswers(a=>a.map((v,i)=>i===group?(group===0?(v.includes(value)?v.filter(x=>x!==value):[...v,value]):value):v));onChange()}}>{lang==='en'?en:ar}</button>)}</div></fieldset>;
}
export function QuoteWizard({lang}){
 const t=W[lang],[stage,setStage]=useState(0),[error,setError]=useState(false),[msg,setMsg]=useState(''),[person,setPerson]=useState(emptyPerson);
 const [answers,setAnswers]=useState(()=>{const v=new URLSearchParams(location.search).get('service');return [services.some(s=>s.id===v)?[v]:[],'','','','','unsure']});
 const head=useRef(null);const changeStage=(s)=>{setStage(s);setError(false);setMsg('');requestAnimationFrame(()=>head.current?.focus())};
 const next=()=>{const requisite=stage===0?[0]:stage===1?[1,2]:[3,4];if(requisite.some(i=>i===0?!answers[0].length:!answers[i])){setError(true);return}changeStage(stage+1)};
 const prepare=e=>{e.preventDefault();if(!validText(person.name)||!validPhone(person.phone)){setError(true);return}setError(false);setMsg([texts[lang].enquiry,...answers.map((v,i)=>t.groups[i]+': '+lbl(lang,i,v)),t.name+': '+person.name.trim(),t.phone+': '+person.phone.trim(),person.notes.trim()?t.notes+': '+person.notes.trim():''].filter(Boolean).join('\n'))};
 const group=i=><Choices key={i} group={i} lang={lang} answers={answers} setAnswers={setAnswers} onChange={()=>{setError(false);setMsg('')}}/>;
 const updatePerson=fn=>{setPerson(fn);setMsg('')};
 useEffect(()=>setMsg(''),[lang]);
 return <div id="wizard">
 <div className="wizard-top"><span className="wizard-step">{t.step} {stage+1} / 4</span><div className="wizard-progress" role="progressbar" aria-label={t.step} aria-valuemin={0} aria-valuemax={4} aria-valuenow={stage+1}><i style={{width:(stage+1)*25+'%'}}/></div></div>
 <h2 tabIndex={-1} ref={head} className="wizard-heading">{t.headings[stage]}</h2><p className="wizard-help">{t.help[stage]}</p>
 <div className="wizard-content min-w-0">
 {stage===0&&group(0)}{stage===1&&[1,2].map(group)}{stage===2&&[3,4,5].map(group)}
 {stage===3&&<><div className="brief-summary"><h3>{t.summary}</h3>{answers.map((v,i)=><div className="brief-line" key={i}><span>{t.groups[i]}</span><strong>{lbl(lang,i,v)}</strong></div>)}</div>
 <form className="wizard-form w-full" onSubmit={prepare}><Field state={person} setState={updatePerson} keyName="name" label={t.name} required/><Field state={person} setState={updatePerson} keyName="phone" label={t.phone} type="tel" required/><Field state={person} setState={updatePerson} keyName="notes" label={t.notes} type="textarea"/><Consent state={person} setState={updatePerson} lang={lang}/><button className="btn dark" type="submit">{t.review}</button></form></>}
 </div><div className="wizard-controls">{stage>0&&<button className="btn secondary" type="button" onClick={()=>changeStage(stage-1)}>{t.previous}</button>}{stage<3&&<button className="btn dark" type="button" onClick={next}>{t.next}</button>}{error&&<p className="wizard-error" role="alert">{stage===3?(lang==='ar'?'يرجى إدخال اسم ورقم هاتف صالحين.':'Enter a valid name and phone number (7–15 digits).'):t.error}</p>}</div>
 {msg&&<Result key={msg} msg={msg} lang={lang}/>}</div>;
}
export function SupportForm({lang}){
 const t=W[lang],[state,setInternal]=useState(()=>{const issue=new URLSearchParams(location.search).get("issue");return {...emptySupport,category:categories.some(c=>c[0]===issue)?issue:""}}),[msg,setMsg]=useState(''),[invalid,setInvalid]=useState(false);
 const setState=fn=>{setInternal(fn);setMsg('');setInvalid(false)};
 useEffect(()=>setMsg(''),[lang]);
 const prepare=e=>{e.preventDefault();if(!validText(state.name)||!validPhone(state.phone)||!validText(state.message,10)){setInvalid(true);return}setInvalid(false);const label=categories.find(a=>a[0]===state.category)?.[lang==='en'?1:2]||'';setMsg([t.supportTitle,t.category+': '+label,state.ref.trim()?t.ref+': '+state.ref.trim():'',t.name+': '+state.name.trim(),t.phone+': '+state.phone.trim(),state.email.trim()?t.emailLabel+': '+state.email.trim():'',t.message+': '+state.message.trim()].filter(Boolean).join('\n'))};
 return <div id="support-form"><h2 className="wizard-heading">{t.supportTitle}</h2><p className="wizard-help">{t.supportInfo}</p>
 <form className="wizard-form w-full" onSubmit={prepare}><label className="wizard-field">{t.category}<select required value={state.category} onChange={e=>setState(s=>({...s,category:e.target.value}))}><option value="">{t.choose}</option>{categories.map(([k,en,ar])=><option key={k} value={k}>{lang==='en'?en:ar}</option>)}</select></label>
 <Field state={state} setState={setState} keyName="ref" label={t.ref}/><Field state={state} setState={setState} keyName="name" label={t.name} required/><Field state={state} setState={setState} keyName="phone" label={t.phone} type="tel" required/><Field state={state} setState={setState} keyName="email" label={t.emailLabel} type="email"/><Field state={state} setState={setState} keyName="message" label={t.message} type="textarea" required/><Consent state={state} setState={setState} lang={lang}/><button type="submit" className="btn dark">{t.prepSupport}</button></form>{invalid&&<p role="alert" className="wizard-error">{lang==='ar'?'أدخل اسماً ورقم هاتف ووصفاً من 10 أحرف على الأقل.':'Enter a valid name, phone and issue description of at least 10 characters.'}</p>}{msg&&<Result key={msg} msg={msg} lang={lang} isSupport/>}</div>;
}
