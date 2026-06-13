import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, Sparkles, GraduationCap, Zap } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const navLinks = [
    { name: 'Bosh sahifa', path: '/' },
    { name: 'Kurslar', path: '/courses' },
    { name: 'AI Chat', path: '/ai-chat' },
    { name: 'Dashboard', path: '/dashboard' },
    { name: "O'qituvchilar", path: '/teachers' },
]

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false)
    const [scrolled, setScrolled] = useState(false)
    const location = useLocation()

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20)
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    return (
        <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'glass-strong shadow-lg shadow-purple-900/10' : 'bg-transparent'}`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">
                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-3 group">
                        <div className="relative">
                            <div className="w-10 h-10 rounded-xl gradient-purple-blue flex items-center justify-center group-hover:shadow-lg group-hover:shadow-purple-500/30 transition-all duration-300">
                                <GraduationCap className="w-6 h-6 text-white" />
                            </div>
                            <Sparkles className="w-3 h-3 text-neon-cyan absolute -top-1 -right-1 opacity-0 group-hover:opacity-100 transition-all duration-300 animate-pulse" />
                        </div>
                        <div className="flex flex-col">
                            <span className="text-xl font-bold font-[Outfit] gradient-text leading-tight">Learnix</span>
                            <span className="text-[10px] text-purple-400 font-medium tracking-[0.2em] uppercase -mt-0.5">AI Platform</span>
                        </div>
                    </Link>

                    {/* Desktop Nav */}
                    <div className="hidden md:flex items-center gap-12">
                        {navLinks.map((link) => (
                            <Link
                                key={link.path}
                                to={link.path}
                                className={`relative px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 ${location.pathname === link.path
                                    ? 'text-white'
                                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                                    }`}
                            >
                                {link.name}
                                {location.pathname === link.path && (
                                    <motion.div
                                        layoutId="navbar-active"
                                        className="absolute inset-0 bg-white/8 rounded-xl border border-white/10"
                                        transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                                    />
                                )}
                            </Link>
                        ))}
                    </div>

                    {/* CTA */}
                    <div className="hidden md:flex items-center gap-6">
                        <Link to="/dashboard" className="text-sm font-medium text-gray-300 hover:text-white px-2 py-2 transition-colors">
                            Kirish
                        </Link>
                        <Link to="/courses" className="btn-primary !py-2.5 !px-8 !text-sm !rounded-xl group">
                            <Zap className="w-4 h-4" />
                            Boshlash
                        </Link>
                    </div>

                    {/* Mobile Toggle */}
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="md:hidden p-2 text-gray-400 hover:text-white transition-colors rounded-xl hover:bg-white/5"
                    >
                        {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden glass-strong border-t border-white/5 overflow-hidden"
                    >
                        <div className="px-4 py-4 space-y-1">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.path}
                                    to={link.path}
                                    onClick={() => setIsOpen(false)}
                                    className={`block px-4 py-3 rounded-xl text-sm font-medium transition-all ${location.pathname === link.path
                                        ? 'text-white bg-white/8 border border-white/10'
                                        : 'text-gray-400 hover:text-white hover:bg-white/5'
                                        }`}
                                >
                                    {link.name}
                                </Link>
                            ))}
                            <div className="pt-3 flex gap-3">
                                <Link to="/dashboard" onClick={() => setIsOpen(false)} className="btn-secondary !py-2.5 !px-5 !text-sm flex-1 text-center justify-center">
                                    Kirish
                                </Link>
                                <Link to="/courses" onClick={() => setIsOpen(false)} className="btn-primary !py-2.5 !px-5 !text-sm flex-1 text-center justify-center">
                                    Boshlash
                                </Link>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    )
}
