import React from 'react'
import {motion} from 'framer-motion'
import {ArrowUpRight, CheckCircle2} from 'lucide-react'
export const fadeUp={hidden:{opacity:0,y:22},show:{opacity:1,y:0,transition:{duration:.55,ease:[.22,1,.36,1]}}}
export function Reveal({children,className='',...props}){return <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{once:true,amount:.12}} className={className} {...props}>{children}</motion.div>}
export function Eyebrow({children,color}){return <div className="eyebrow" style={color?{color}:undefined}><i/>{children}</div>}
export function SectionHeading({eyebrow,title,copy,light=false}){return <div className={`section-heading ${light?'light':''}`}><Eyebrow>{eyebrow}</Eyebrow><h2>{title}</h2>{copy&&<p>{copy}</p>}</div>}
export function Button({to,children,secondary=false,arrow=true}){const cls=`button ${secondary?'button-secondary':''}`;return <a className={cls} href={to}>{children}{arrow&&<ArrowUpRight size={17}/>}</a>}
export function FormNotice(){return <div className="form-notice"><CheckCircle2 size={18}/><span><strong>Frontend demo confirmation.</strong> Your details have passed browser-side validation. This build is awaiting backend integration, so no data has been transmitted or saved.</span></div>}
export function PageHero({eyebrow,title,copy,light=false}){return <section className={`page-hero ${light?'page-hero-light':''}`}><div className="container"><Eyebrow>{eyebrow}</Eyebrow><h1>{title}</h1><p>{copy}</p></div></section>}
