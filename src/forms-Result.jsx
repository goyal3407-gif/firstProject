import React,{useEffect,useRef,useState} from 'react';
import {texts,W} from './content';
import {COMPANY as C} from './config';
import {VALID_WHATSAPP,validEmail} from './components';
import {emailReady,sendEmail,whatsappUrl} from './delivery.js';
export function Result({msg,lang,isSupport=false}){
 const t=W[lang],ar=lang==='ar',ref=useRef(null),[copied,setCopied]=useState(false),[status,setStatus]=useState('idle'),[copyError,setCopyError]=useState(false),busy=useRef(false);
 useEffect(()=>{setCopied(false);setStatus('idle');ref.current?.scrollIntoView({block:'nearest'})},[msg]);
 const mail=isSupport?C.supportEmail||C.email:C.email;const hasMail=Boolean(C.liveMode&&C.name&&validEmail(mail));const ready=emailReady(isSupport);const wa=C.liveMode&&C.name&&VALID_WHATSAPP?whatsappUrl(C.whatsapp,msg):null;
 async function deliver(){if(busy.current||status==='sent')return;busy.current=true;setStatus('sending');try{await sendEmail(msg,isSupport);setStatus('sent')}catch{setStatus('error')}finally{busy.current=false}}
 function printBrief(){document.body.dataset.printBrief='true';const cleanup=()=>{delete document.body.dataset.printBrief;window.removeEventListener('afterprint',cleanup)};window.addEventListener('afterprint',cleanup);try{window.print()}catch{cleanup();setCopyError(true)}}
 function downloadBrief(){const url=URL.createObjectURL(new Blob(['\ufeff',msg,'\n',ar?'طلب للمراجعة وليس عرض سعر نهائي.':'Prepared for review; not a formal quotation.'],{type:'text/plain;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='project-request.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}

 return <div className="wizard-result" ref={ref} aria-label={ar?'ملخص الطلب':'Request review'}><h3>{status==='sent'?(ar?'تم قبول الطلب للإرسال':'Email accepted for delivery'):t.preview}</h3><pre>{msg}</pre><div className="result-actions">
 {ready&&<button className="btn dark" type="button" disabled={status==='sending'||status==='sent'} onClick={deliver}>{status==='sending'?(ar?'جارٍ الإرسال':'Sending…'):status==='sent'?(ar?'تم الإرسال':'Email accepted'):(ar?'إرسال بالبريد':'Send email')}</button>}
 {wa&&<a className="btn whatsapp" href={wa} target="_blank" rel="noopener noreferrer">{ar?'إرسال عبر واتساب':'Open WhatsApp to send'}</a>}
 {hasMail&&<a className="btn secondary" href={'mailto:'+mail+'?subject='+encodeURIComponent(isSupport?t.supportTitle:texts[lang].enquiry)+'&body='+encodeURIComponent(msg)}>{ar?'مسودة البريد':'Open email draft'}</a>}
 <button type="button" className="btn secondary" onClick={async()=>{try{await navigator.clipboard.writeText(msg);setCopied(true);setCopyError(false)}catch{setCopyError(true)}}}>{copied?t.sent:t.copy}</button>{!isSupport&&<button type="button" className="btn secondary" onClick={printBrief}>{ar?'طباعة / PDF':'Print / Save PDF'}</button>}{!isSupport&&<button type="button" className="btn secondary" onClick={downloadBrief}>{ar?'تنزيل موجز الطلب':'Download brief'}</button>}</div>
 <p aria-live="polite">{status==='sent'?(ar?'قبل مزود البريد الطلب. لا يمكن تأكيد وصوله إلى صندوق الوارد.':'Email provider accepted the request; inbox delivery is not guaranteed.'):status==='error'?(ar?'تعذر تأكيد الإرسال. تحقق قبل المحاولة مجدداً.':'Email could not be confirmed. Check before retrying or use the alternative contact route.'):!ready&&!hasMail&&!wa?(isSupport?t.noTicket:t.noSend):''}</p>{copyError&&<p role="alert">{ar?'انسخ النص يدوياً أو اسمح بالنوافذ المنبثقة.':'Copy the text manually or download the brief.'}</p>}{wa&&<p>{ar?'اضغط إرسال داخل واتساب لإكمال الطلب.':'Press Send inside WhatsApp to complete delivery.'}</p>}</div>;
}
