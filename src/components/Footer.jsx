import React from 'react';
import { Link } from 'react-router-dom';
import { FaGithub, FaLinkedin, FaYoutube, FaEnvelope } from 'react-icons/fa';

const Footer = () => {
    return (
        <footer className="bg-secondary text-slate-300 py-12 sm:py-16 border-t border-slate-800">
            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-16">
                <div className="flex flex-col items-start lg:col-span-8">
                    <h3 className="text-2xl font-bold text-white mb-6">Edge Robotics Studio</h3>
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
            <div className="max-w-7xl mx-auto px-6 mt-12 pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4 text-sm text-slate-400">
                <span>© {new Date().getFullYear()} Edge Robotics Studio. All rights reserved.</span>
                <span className="hidden sm:inline text-slate-600" aria-hidden="true">•</span>
                <Link to="/careers/" className="hover:text-primary transition-colors">
                    Careers
                </Link>
            </div>
        </footer>
    );
};
export default Footer;
