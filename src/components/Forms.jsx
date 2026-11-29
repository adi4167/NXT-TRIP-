import React,{useState} from 'react'
import {ArrowUpRight,LoaderCircle} from 'lucide-react'
import {FormNotice} from './UI'
export default function SmartForm({kind='partnership'}){
 const isStudent=kind==='student', isContact=kind==='contact'
 const [values,setValues]=useState({}),[errors,setErrors]=useState({}),[loading,setLoading]=useState(false),[submitted,setSubmitted]=useState(false)
 const fields=isStudent?[
  ['fullName','Full Name','text',true],['college','College','text',true],['course','Course','text',true],['year','Year','select',true,['1st Year','2nd Year','3rd Year','4th Year','Graduate','Other']],['email','Email','email',true],['phone','Phone','tel',true],['interest','Area of Interest','select',true,['Creative','Travel','Academy','All Three']]
 ]:isContact?[
  ['name','Full Name','text',true],['email','Email','email',true],['phone','Phone','tel',false],['category','Enquiry Category','select',true,['Business','Partnership','Student','General']],['message','Message','textarea',true]
 ]:[
  ['name','Your Name','text',true],['businessName','Business Name','text',true],['businessType','Business Type','select',true,['Hotel','Café','Homestay','Local Guide','Tourism Business','College','Other']],['location','Location','text',true],['email','Email','email',true],['phone','Phone','tel',true],['message','Tell us about your business / goals','textarea',true]
 ]
 const set=(key,val)=>setValues(p=>({...p,[key]:val}))
 const validate=()=>{const e={};fields.forEach(([key,label,type,required])=>{const v=(values[key]||'').trim();if(required&&!v)e[key]=`${label} is required`;else if(type==='email'&&v&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v))e[key]='Enter a valid email address';else if(type==='tel'&&v&&!/^[+()\d\s-]{7,18}$/.test(v))e[key]='Enter a valid phone number'});setErrors(e);return Object.keys(e).length===0}
 const submit=async e=>{e.preventDefault();if(!validate())return;setLoading(true);await new Promise(r=>setTimeout(r,650));setLoading(false);setSubmitted(true)}
 if(submitted)return <FormNotice/>
 return <form className="smart-form" onSubmit={submit} noValidate><div className="form-grid">{fields.map(([key,label,type,required,options])=><label key={key} className={`form-field ${type==='textarea'?'full-field':''}`}><span>{label}{required&&<b> *</b>}</span>{type==='select'?<select value={values[key]||''} onChange={e=>set(key,e.target.value)}><option value="">Select {label.toLowerCase()}</option>{options.map(o=><option key={o}>{o}</option>)}</select>:type==='textarea'?<textarea rows="4" placeholder="Share a few details..." value={values[key]||''} onChange={e=>set(key,e.target.value)}/>:<input type={type} placeholder={type==='email'?'you@example.com':type==='tel'?'+91 00000 00000':`Enter ${label.toLowerCase()}`} value={values[key]||''} onChange={e=>set(key,e.target.value)}/ >}{errors[key]&&<small className="field-error">{errors[key]}</small>}</label>)}</div><button className="button form-submit" type="submit" disabled={loading}>{loading?<><LoaderCircle className="spin" size={17}/> Checking details…</>:<>Submit enquiry <ArrowUpRight size={17}/></>}</button><p className="form-privacy">Demo form · No information is sent or stored until a backend is connected.</p></form>
}