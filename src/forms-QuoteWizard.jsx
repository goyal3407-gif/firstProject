import {designFromQuery} from './commercial-utils.js';
import {sitePathFor as pathFor} from './routes.js';
import React,{useEffect,useRef,useState} from 'react';
import {texts,services,W,opt} from './content';
import {COMPANY as C} from './config';
import {VALID_WHATSAPP,validEmail} from './components';
import {validPhone,validText,emailReady,sendEmail,whatsappUrl} from './delivery.js';
const lbl=(lang,group,value)=>Array.isArray(value)?value.map(v=>lbl(lang,group,v)).join(' / '):opt[group].find(o=>o[0]===value)?.[lang==='en'?1:2]||'—';
function selectedDesign(lang){if(typeof location==='undefined')return '';const raw=new URLSearchParams(location.search).get('design');if(!raw)return '';const d=designFromQuery(raw);const names=lang==='ar'?['لون الجدار','السقف','الإضاءة','الأرضية']:['Wall colour','Ceiling','Lighting','Floor'];const options=lang==='ar'?[['عاجي','أخضر','طيني','رمادي','أبيض','داكن'],['مسطح','مخفي','خطي'],['إيقاف','دافئ'],['خشبي','حجري']]:[['Ivory','Sage','Clay','Slate','White','Forest'],['Flat','Cove','Linear'],['Off','Warm'],['Timber','Stone']];return (lang==='ar'?'تصور التصميم: ':'Design concept: ')+Object.values(d).map((v,i)=>names[i]+': '+options[i][v]).join(' / ')}
const emptyPerson={name:'',phone:'',notes:'',email:'',agree:false};
function Field({state,setState,keyName,label,type='text',required=false}){
 const props={value:state[keyName],required,maxLength:type==='textarea'?1000:120,onChange:e=>setState(s=>({...s,[keyName]:e.target.value})),name:keyName};
 const extras=type==='tel'?{inputMode:'tel',autoComplete:'tel'}:type==='email'?{autoComplete:'email'}:keyName==='name'?{autoComplete:'name'}:{};
 return <label className="wizard-field">{label}{type==='textarea'?<textarea rows={4} {...props}/>:<input type={type} {...props} {...extras}/>}</label>;
}
function Consent({state,setState,lang}){return <label className="check"><input type="checkbox" required checked={state.agree} onChange={e=>setState(s=>({...s,agree:e.target.checked}))}/><span>{W[lang].agree} <a href={pathFor(lang,"privacy")} target="_blank" rel="noopener noreferrer" className="privacy-link">{lang==='ar'?'الخصوصية':'Privacy'}</a></span></label>}
export function Result({msg,lang,isSupport=false}){
 const t=W[lang],ar=lang==='ar',ref=useRef(null),[copied,setCopied]=useState(false),[status,setStatus]=useState('idle'),[copyError,setCopyError]=useState(false),busy=useRef(false);
 useEffect(()=>{setCopied(false);setStatus('idle');ref.current?.scrollIntoView({block:'nearest'})},[msg]);
 const mail=isSupport?C.supportEmail||C.email:C.email;const hasMail=Boolean(C.liveMode&&C.name&&validEmail(mail));const ready=emailReady(isSupport);const wa=C.liveMode&&C.name&&VALID_WHATSAPP?whatsappUrl(C.whatsapp,msg):null;
 async function deliver(){if(busy.current||status==='sent')return;busy.current=true;setStatus('sending');try{await sendEmail(msg,isSupport);setStatus('sent')}catch{setStatus('error')}finally{busy.current=false}}
 function printBrief(){const w=window.open('','_blank');if(!w){setCopyError(true);return;}w.opener=null;const d=w.document;d.title=ar?'ملخص الطلب':'Project request';const h=d.createElement('h1');h.textContent=ar?'ملخص الطلب':'Project request — not a price quote';const pre=d.createElement('pre');pre.textContent=msg;pre.style.whiteSpace='pre-wrap';pre.style.font='16px sans-serif';d.body.dir=ar?'rtl':'ltr';d.body.style.cssText='margin:40px auto;max-width:760px;padding:24px;color:#142720;font:16px system-ui,sans-serif';const brand=d.createElement('p');brand.textContent=(ar?C.nameAr||C.name:C.name)||(ar?'أعمال التشطيبات':'INTERIOR WORKS');brand.style.cssText='font-weight:700;letter-spacing:1px;border-bottom:3px solid #b99a6a;padding-bottom:18px';h.style.cssText='font-size:30px;font-weight:500';pre.style.cssText='white-space:pre-wrap;overflow-wrap:anywhere;line-height:1.65;font:16px system-ui,sans-serif';const note=d.createElement('p');note.textContent=ar?'طلب للمراجعة وليس عرض سعر نهائي.':'Prepared for review. This is not a final price quotation.';note.style.cssText='border-top:1px solid #b99a6a;padding-top:15px;color:#53635c';d.body.append(brand,h,pre,note);w.print();}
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
 const [answers,setAnswers]=useState(()=>{const v=new URLSearchParams(typeof location==='undefined'?'':location.search).get('service');return [services.some(s=>s.id===v)?[v]:[],'','','','','unsure']});
 const head=useRef(null);const changeStage=(s)=>{setStage(s);setError(false);setMsg('');requestAnimationFrame(()=>head.current?.focus())};
 const next=()=>{const requisite=stage===0?[0]:stage===1?[1,2]:[3,4];if(requisite.some(i=>i===0?!answers[0].length:!answers[i])){setError(true);return}changeStage(stage+1)};
 const prepare=e=>{e.preventDefault();if(!validText(person.name)||!validPhone(person.phone)){setError(true);return}setError(false);setMsg([texts[lang].enquiry,selectedDesign(lang),...answers.map((v,i)=>t.groups[i]+': '+lbl(lang,i,v)),t.name+': '+person.name.trim(),t.phone+': '+person.phone.trim(),person.email.trim()?t.emailLabel+': '+person.email.trim():'',person.notes.trim()?t.notes+': '+person.notes.trim():''].filter(Boolean).join('\n'))};
 const group=i=><Choices key={i} group={i} lang={lang} answers={answers} setAnswers={setAnswers} onChange={()=>{setError(false);setMsg('')}}/>;
 const updatePerson=fn=>{setPerson(fn);setMsg('')};
 useEffect(()=>setMsg(''),[lang]);
 return <div id="wizard">
 <div className="wizard-top"><span className="wizard-step">{t.step} {stage+1} / 4</span><div className="wizard-progress" role="progressbar" aria-label={t.step} aria-valuemin={0} aria-valuemax={4} aria-valuenow={stage+1}><i style={{width:(stage+1)*25+'%'}}/></div></div>
 {selectedDesign(lang)&&<p className="notice" role="status">{selectedDesign(lang)}</p>}<h2 tabIndex={-1} ref={head} className="wizard-heading">{t.headings[stage]}</h2><p className="wizard-help">{t.help[stage]}</p>
 <div className="wizard-content min-w-0">
 {stage===0&&group(0)}{stage===1&&[1,2].map(group)}{stage===2&&[3,4,5].map(group)}
 {stage===3&&<><div className="brief-summary"><h3>{t.summary}</h3>{answers.map((v,i)=><div className="brief-line" key={i}><span>{t.groups[i]}</span><strong>{lbl(lang,i,v)}</strong></div>)}</div>
 <form className="wizard-form w-full" onSubmit={prepare}><Field state={person} setState={updatePerson} keyName="name" label={t.name} required/><Field state={person} setState={updatePerson} keyName="phone" label={t.phone} type="tel" required/><Field state={person} setState={updatePerson} keyName="email" label={t.emailLabel} type="email"/><Field state={person} setState={updatePerson} keyName="notes" label={t.notes} type="textarea"/><Consent state={person} setState={updatePerson} lang={lang}/><button className="btn dark" type="submit">{t.review}</button></form></>}
 </div><div className="wizard-controls">{stage>0&&<button className="btn secondary" type="button" onClick={()=>changeStage(stage-1)}>{t.previous}</button>}{stage<3&&<button className="btn dark" type="button" onClick={next}>{t.next}</button>}{error&&<p className="wizard-error" role="alert">{stage===3?(lang==='ar'?'يرجى إدخال اسم ورقم هاتف صالحين.':'Enter a valid name and phone number (8–15 digits).'):t.error}</p>}</div>
 {msg&&<Result key={msg} msg={msg} lang={lang}/>}</div>;
}
