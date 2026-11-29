import React,{useState} from 'react'
import {Link} from 'react-router-dom'
import {ArrowRight,ArrowUpRight,ChevronRight,Users,Camera,Eye,CalendarCheck,Store,GraduationCap,Sparkles} from 'lucide-react'
import {verticals} from '../data'
const steps=[
 ['Student Community','People, skills and shared interests',Users],
 ['Creative Content','Stories, photos and campaigns',Camera],
 ['Hotel & Cafe Visibility','Local businesses reach new audiences',Eye],
 ['Travel Enquiries','Interest turns into trip conversations',CalendarCheck],
 ['Bookings','Availability and details are confirmed',ArrowRight],
 ['Local Business Revenue','Visitors support local operators',Store],
 ['Academy Training','Students build practical capabilities',GraduationCap],
 ['Student Opportunities','Projects, exposure and pathways',Sparkles]
]
export default function InteractiveEcosystem(){
 const [active,setActive]=useState(0)
 return <div className="ecosystem-wrap">
  <div className="vertical-cards">{verticals.map((v,i)=><Link key={v.id} to={`/businesses#${v.id}`} className={`vertical-card ${v.accent}`}><span className="card-index">0{i+1} / VERTICAL</span><h3>{v.name}</h3><p>{v.short}</p><span className="vertical-bottom">{v.verb}<ArrowUpRight size={18}/></span></Link>)}</div>
  <div className="flywheel-panel"><div className="flywheel-head"><div><span className="mini-label">THE OPERATING LOOP</span><h3>One ecosystem. Always in motion.</h3></div><span className="loop-tag">8 connected steps</span></div>
   <div className="flywheel-grid">{steps.map(([name,desc,Icon],i)=><button key={name} onClick={()=>setActive(i)} className={`fly-step ${active===i?'selected':''}`} aria-pressed={active===i}><span className="step-num">0{i+1}</span><Icon size={19}/><strong>{name}</strong><ChevronRight className="step-chevron" size={16}/></button>)}</div>
   <div className="step-detail"><span className="detail-number">STEP 0{active+1}</span><div><strong>{steps[active][0]}</strong><p>{steps[active][1]}</p></div><div className="detail-controls"><button onClick={()=>setActive((active+7)%8)} aria-label="Previous step">←</button><button onClick={()=>setActive((active+1)%8)} aria-label="Next step">→</button></div></div>
   <div className="flywheel-foot"><span>COMMUNITY</span><i/><span>LOCAL BUSINESS</span><i/><span>OPPORTUNITY</span></div>
  </div>
 </div>
}