import { Link } from 'react-router-dom'
import { Brain, Github, Twitter, Linkedin, Mail, Heart } from 'lucide-react'

const footerLinks = {
    Product: [
        { name: 'Courses', path: '/courses' },
        { name: 'AI Teacher', path: '/ai-chat' },
        { name: 'Mock Exams', path: '/mock-exam' },
        { name: 'Certificates', path: '/certificate' },
    ],
    Company: [
        { name: 'About Us', path: '#' },
        { name: 'Careers', path: '#' },
        { name: 'Blog', path: '#' },
        { name: 'Press', path: '#' },
    ],
    Support: [
        { name: 'Help Center', path: '#' },
        { name: 'Contact', path: '#' },
        { name: 'Privacy Policy', path: '#' },
        { name: 'Terms of Service', path: '#' },
    ],
}

export default function Footer() {
    return (
        <footer className="relative border-t border-white/5">
            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-purple-900/10 to-transparent pointer-events-none" />

            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
                    {/* Brand */}
                    <div className="col-span-2">
                        <Link to="/" className="flex items-center gap-2 mb-4">
                            <Brain className="w-8 h-8 text-purple-400" />
                            <span className="text-xl font-bold font-[Poppins] gradient-text">EduAI</span>
                        </Link>
                        <p className="text-gray-400 text-sm leading-relaxed mb-6 max-w-xs">
                            Learn smarter with AI-powered courses, personalized study plans, and real-time progress tracking.
                        </p>
                        <div className="flex gap-3">
                            {[Twitter, Github, Linkedin, Mail].map((Icon, i) => (
                                <a
                                    key={i}
                                    href="#"
                                    className="w-10 h-10 rounded-lg glass flex items-center justify-center text-gray-400 hover:text-purple-400 hover:border-purple-500/30 transition-all duration-300"
                                >
                                    <Icon className="w-4 h-4" />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Link Columns */}
                    {Object.entries(footerLinks).map(([title, links]) => (
                        <div key={title}>
                            <h4 className="text-white font-semibold text-sm mb-4">{title}</h4>
                            <ul className="space-y-3">
                                {links.map((link) => (
                                    <li key={link.name}>
                                        <Link
                                            to={link.path}
                                            className="text-gray-400 text-sm hover:text-purple-400 transition-colors duration-300"
                                        >
                                            {link.name}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* Bottom */}
                <div className="mt-12 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <p className="text-gray-500 text-sm">
                        © 2026 EduAI. All rights reserved.
                    </p>
                    <p className="text-gray-500 text-sm flex items-center gap-1">
                        Made with <Heart className="w-3 h-3 text-red-400 fill-red-400" /> by EduAI Team
                    </p>
                </div>
            </div>
        </footer>
    )
}
