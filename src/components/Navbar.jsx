import React, {useState} from 'react'
import {NavLink, Link} from 'react-router-dom'
import {Menu, X, ArrowUpRight} from 'lucide-react'
import Logo from './Logo'
const links=[['Home','/'],['About Us','/about'],['Our Businesses','/businesses'],['Destinations','/destinations'],['Partner With Us','/partner']]
export default function Navbar(){
 const [open,setOpen]=useState(false)
 const close=()=>setOpen(false)
 return <header className="site-header">
  <nav className="nav-shell" aria-label="Main navigation">
   <Link to="/" onClick={close} className="logo-link"><Logo/></Link>
   <div className="desktop-nav">{links.map(([label,to])=><NavLink key={to} to={to} end={to==='/'} className={({isActive})=>isActive?'nav-link active':'nav-link'}>{label}</NavLink>)}</div>
   <div className="nav-actions"><Link className="nav-join" to="/community">Join community <ArrowUpRight size={15}/></Link>
    <button className="menu-toggle" aria-label={open?'Close menu':'Open menu'} aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
   </div>
  </nav>
  {open&&<div className="mobile-menu">{[...links,['Join Our Community','/community'],['Contact Us','/contact']].map(([label,to])=><NavLink key={to} to={to} onClick={close}>{label}<ArrowUpRight size={16}/></NavLink>)}</div>}
 </header>
}