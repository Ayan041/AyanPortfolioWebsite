import React from "react";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

const Footer = () => {
    return (
        <footer
            id="footer"
            className="bg-[#0a0a18] text-gray-300 pt-28 pb-8 px-6 clip-path-top-peak"
        >
            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
                {/* Brand / About */}
                <div>
                    <h2 className="text-2xl font-bold text-white">Ayan Portfolio</h2>
                    <p className="mt-4 text-sm text-gray-400 leading-6">
                        A modern and beautifully designed developer portfolio built using
                        <span className="text-purple-400 font-semibold"> React & Tailwind CSS</span>.
                    </p>
                </div>

                {/* Quick Navigation */}
                <div>
                    <h3 className="text-xl font-semibold text-white">Navigation</h3>
                    <ul className="mt-4 space-y-3 text-sm">
                        <li><a href="#about" className="hover:text-white transition">About</a></li>
                        <li><a href="#skills" className="hover:text-white transition">Skills</a></li>
                        <li><a href="#experience" className="hover:text-white transition">Experience</a></li>
                        <li><a href="#work" className="hover:text-white transition">Projects</a></li>
                        <li><a href="#contact" className="hover:text-white transition">Contact</a></li>
                    </ul>
                </div>

                {/* Social Links */}
                <div>
                    <h3 className="text-xl font-semibold text-white">Connect With Me</h3>
                    <div className="flex gap-5 mt-4">
                        <a
                            href="https://github.com/Ayan041"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-3 bg-gray-800 rounded-full hover:bg-purple-600 transition-all shadow-lg hover:shadow-purple-500/40"
                        >
                            <FaGithub className="text-xl" />
                        </a>
                        <a
                            href="https://www.linkedin.com/in/ayanjana3002/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-3 bg-gray-800 rounded-full hover:bg-purple-600 transition-all shadow-lg hover:shadow-purple-500/40"
                        >
                            <FaLinkedin className="text-xl" />
                        </a>
                        <a
                            href="mailto:ayanjana300702@gmail.com"
                            className="p-3 bg-gray-800 rounded-full hover:bg-purple-600 transition-all shadow-lg hover:shadow-purple-500/40"
                        >
                            <FaEnvelope className="text-xl" />
                        </a>
                    </div>
                </div>
            </div>

            {/* Bottom Section */}
            <div className="text-center mt-14 text-sm text-gray-500 border-t border-gray-700/30 pt-6">
                © {new Date().getFullYear()} <span className="text-white font-semibold">Ayan Jana</span> — All Rights Reserved.
            </div>
        </footer>
    );
};

export default Footer;