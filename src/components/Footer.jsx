import React from 'react';
import { Link } from 'react-router-dom';
import { FaGithub, FaLinkedin, FaYoutube, FaEnvelope } from 'react-icons/fa';
import logo from '../assets/logo.png';

const Footer = () => {
    return (
        <footer className="bg-secondary text-slate-300 py-12 sm:py-16 border-t border-slate-800">
            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-16">
                <div className="flex flex-col items-start lg:col-span-8">
                    <Link to="/" className="flex items-center gap-2.5 mb-5 -ml-2.5 md:-ml-3 group">
                        <div className="relative shrink-0">
                            <div className="absolute inset-0 bg-primary/20 blur-md rounded-full scale-110 group-hover:bg-primary/40 transition-colors"></div>
                            <img src={logo} className="relative w-16 h-16 md:w-[76px] md:h-[76px] z-10" alt="Edge Robotics Studio Logo" />
                        </div>
                        <span className="h-[48px] md:h-[56px] mt-[1.5px] md:mt-[2px] flex flex-col justify-between font-medium tracking-wider text-[13px] md:text-[15.5px] leading-none text-white">
                            <span>Edge</span>
                            <span>Robotics</span>
                            <span>Studio</span>
                        </span>
                    </Link>
                    <p className="text-sm text-slate-400 leading-relaxed text-justify max-w-[350px]" style={{ textAlignLast: 'justify' }}>
                        Bridging the gap between knowledge and creation by making technology, tools, and learning accessible to anyone who wants to learn, build, and innovate.
                    </p>
                </div>
                <div className="lg:col-span-4">
                    <h4 className="text-white font-semibold mb-6 uppercase tracking-wider text-xs">Connect</h4>
                    <div className="flex gap-4">
                        <a href="https://github.com/Edge-Robotics-Studio" aria-label="GitHub" target="_blank" rel="noopener noreferrer" className="p-2 bg-slate-800 rounded-lg hover:bg-primary hover:text-slate-950 transition-all">
                            <FaGithub size={20} />
                        </a>
                        <a href="https://www.linkedin.com/company/edgeroboticsstudio" aria-label="LinkedIn" target="_blank" rel="noopener noreferrer" className="p-2 bg-slate-800 rounded-lg hover:bg-primary hover:text-slate-950 transition-all">
                            <FaLinkedin size={20} />
                        </a>
                        <a href="https://www.youtube.com/@edge_robotics_studio" aria-label="YouTube" target="_blank" rel="noopener noreferrer" className="p-2 bg-slate-800 rounded-lg hover:bg-primary hover:text-slate-950 transition-all">
                            <FaYoutube size={20} />
                        </a>

                        <a href="mailto:edgeroboticsstudio@gmail.com" aria-label="Email" className="p-2 bg-slate-800 rounded-lg hover:bg-primary hover:text-slate-950 transition-all">
                            <FaEnvelope size={20} />
                        </a>
                    </div>
                </div>
            </div>
            <div className="max-w-7xl mx-auto px-6 mt-12 pt-8 border-t border-slate-800 text-center text-sm text-slate-400">
                © {new Date().getFullYear()} Edge Robotics Studio. All rights reserved.
            </div>
        </footer>
    );
};
export default Footer;
