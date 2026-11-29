import React from 'react'
import {Link} from 'react-router-dom'
import {ArrowUpRight, Instagram, Linkedin, Mail} from 'lucide-react'
import Logo from './Logo'
export default function Footer(){return <footer className="footer">
 <div className="container footer-top"><div className="footer-brand"><Logo/><p>A student-powered tourism ecosystem connecting creativity, travel and opportunity.</p><span className="footer-tag">TRAVEL. CREATE. EXPERIENCE.</span></div>
 <div><h4>Explore</h4><Link to="/about">About NXT TRIP</Link><Link to="/businesses">Our Businesses</Link><Link to="/destinations">Destinations</Link></div>
 <div><h4>Get Involved</h4><Link to="/partner">Partner With Us</Link><Link to="/community">Join Our Community</Link><Link to="/contact">Contact</Link></div>
 <div><h4>Connect</h4><a href="mailto:hello@nxttrip.example"><Mail size={15}/> hello@nxttrip.example</a><a href="#" aria-label="Instagram placeholder"><Instagram size={15}/> Instagram — coming soon</a><a href="#" aria-label="LinkedIn placeholder"><Linkedin size={15}/> LinkedIn — coming soon</a></div></div>
 <div className="container footer-bottom"><span>© {new Date().getFullYear()} NXT TRIP. Built for connected experiences.</span><span>Independent student-powered ecosystem · India</span></div>
 </footer>}