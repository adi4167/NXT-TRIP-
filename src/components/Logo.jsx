import React from 'react'
export default function Logo({light=true, small=false}) {
 return <span className={`brand-lockup ${small?'brand-small':''}`}>
   <svg className="brand-mark" viewBox="0 0 48 48" role="img" aria-label="NXT TRIP Kinetic X mark">
    <path d="M7 8h11l23 32H30L7 8Z" fill="currentColor"/>
    <path d="M41 8H30L7 40h11L41 8Z" fill="#35C6C8"/>
    <path d="M18 8h12l6 8-6 8L18 8Z" fill="#C6F36B" opacity=".95"/>
   </svg>
   <span className="brand-word"><strong>NXT</strong><span>TRIP</span></span>
 </span>
}