import React,{useEffect} from 'react'
import {Routes,Route,useLocation} from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import About from './pages/About'
import Businesses from './pages/Businesses'
import Destinations from './pages/Destinations'
import Partner from './pages/Partner'
import Community from './pages/Community'
import Contact from './pages/Contact'
const titles={'/':'NXT TRIP — Travel. Create. Experience.','/about':'About Us — NXT TRIP','/businesses':'Our Businesses — NXT TRIP','/destinations':'Destinations — NXT TRIP','/partner':'Partner With Us — NXT TRIP','/community':'Join Our Community — NXT TRIP','/contact':'Contact Us — NXT TRIP'}
function RouteEffects(){const location=useLocation();useEffect(()=>{window.scrollTo({top:0,behavior:'smooth'});document.title=titles[location.pathname]||'NXT TRIP — Travel. Create. Experience.'},[location]);return null}
export default function App(){return <><RouteEffects/><Navbar/><main id="main-content"><Routes><Route path="/" element={<Home/>}/><Route path="/about" element={<About/>}/><Route path="/businesses" element={<Businesses/>}/><Route path="/destinations" element={<Destinations/>}/><Route path="/partner" element={<Partner/>}/><Route path="/community" element={<Community/>}/><Route path="/contact" element={<Contact/>}/><Route path="*" element={<Home/>}/></Routes></main><Footer/></>}
