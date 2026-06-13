import { useState } from 'react'
import { Outlet, Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
    LayoutDashboard, BookOpen, MessageSquare, Trophy, ShoppingBag,
    FileCheck, Award, Brain, Sparkles, Menu, X, LogOut, Settings,
    Flame, Coins
} from 'lucide-react'

const sidebarLinks = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'AI Chat', path: '/ai-chat', icon: MessageSquare },
    { name: 'Courses', path: '/courses', icon: BookOpen },
    { name: 'Quiz', path: '/quiz', icon: Trophy },
    { name: 'Mock Exam', path: '/mock-exam', icon: FileCheck },
    { name: 'Reward Shop', path: '/shop', icon: ShoppingBag },
    { name: 'Certificate', path: '/certificate', icon: Award },
]

export default function DashboardLayout() {
    const [sidebarOpen, setSidebarOpen] = useState(false)
    const location = useLocation()

    return (
        <div className="min-h-screen flex bg-dark-900">
            {/* Desktop Sidebar */}
            <aside className="hidden lg:flex flex-col w-64 glass-strong border-r border-white/5 fixed inset-y-0 left-0 z-40">
                <div className="p-6">
                    <Link to="/" className="flex items-center gap-2 group">
                        <Brain className="w-8 h-8 text-purple-400" />
                        <span className="text-xl font-bold font-[Poppins] gradient-text">EduAI</span>
                    </Link>
                </div>

                <nav className="flex-1 px-3 space-y-1 overflow-y-auto">
                    {sidebarLinks.map((link) => {
                        const Icon = link.icon
                        const active = location.pathname === link.path
                        return (
                            <Link
                                key={link.path}
                                to={link.path}
                                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-300 ${active
                                        ? 'bg-purple-500/20 text-purple-400 border border-purple-500/20'
                                        : 'text-gray-400 hover:text-white hover:bg-white/5'
                                    }`}
                            >
                                <Icon className="w-5 h-5" />
                                {link.name}
                                {active && <Sparkles className="w-3 h-3 ml-auto text-purple-400" />}
                            </Link>
                        )
                    })}
                </nav>

                <div className="p-4 border-t border-white/5">
                    <div className="flex items-center gap-3 px-3 py-2 text-gray-400">
                        <div className="w-8 h-8 rounded-full gradient-purple-blue flex items-center justify-center text-white text-sm font-bold">
                            A
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-white truncate">Alex Student</p>
                            <p className="text-xs text-gray-500">Level 12</p>
                        </div>
                        <Settings className="w-4 h-4 cursor-pointer hover:text-white transition-colors" />
                    </div>
                </div>
            </aside>

            {/* Mobile header */}
            <div className="lg:hidden fixed top-0 left-0 right-0 z-50 glass-strong border-b border-white/5">
                <div className="flex items-center justify-between h-16 px-4">
                    <button onClick={() => setSidebarOpen(true)} className="text-gray-400 hover:text-white">
                        <Menu className="w-6 h-6" />
                    </button>
                    <Link to="/" className="flex items-center gap-2">
                        <Brain className="w-6 h-6 text-purple-400" />
                        <span className="text-lg font-bold font-[Poppins] gradient-text">EduAI</span>
                    </Link>
                    <div className="flex items-center gap-2 text-sm">
                        <Flame className="w-4 h-4 text-orange-400" />
                        <span className="text-orange-400 font-bold">7</span>
                        <Coins className="w-4 h-4 text-yellow-400 ml-2" />
                        <span className="text-yellow-400 font-bold">850</span>
                    </div>
                </div>
            </div>

            {/* Mobile Sidebar Overlay */}
            <AnimatePresence>
                {sidebarOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="lg:hidden fixed inset-0 bg-black/60 z-50"
                            onClick={() => setSidebarOpen(false)}
                        />
                        <motion.aside
                            initial={{ x: -280 }}
                            animate={{ x: 0 }}
                            exit={{ x: -280 }}
                            transition={{ type: 'spring', damping: 25 }}
                            className="lg:hidden fixed inset-y-0 left-0 w-72 glass-strong border-r border-white/5 z-50"
                        >
                            <div className="flex items-center justify-between p-6">
                                <Link to="/" className="flex items-center gap-2">
                                    <Brain className="w-8 h-8 text-purple-400" />
                                    <span className="text-xl font-bold font-[Poppins] gradient-text">EduAI</span>
                                </Link>
                                <button onClick={() => setSidebarOpen(false)} className="text-gray-400 hover:text-white">
                                    <X className="w-5 h-5" />
                                </button>
                            </div>
                            <nav className="px-3 space-y-1">
                                {sidebarLinks.map((link) => {
                                    const Icon = link.icon
                                    const active = location.pathname === link.path
                                    return (
                                        <Link
                                            key={link.path}
                                            to={link.path}
                                            onClick={() => setSidebarOpen(false)}
                                            className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-300 ${active
                                                    ? 'bg-purple-500/20 text-purple-400 border border-purple-500/20'
                                                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                                                }`}
                                        >
                                            <Icon className="w-5 h-5" />
                                            {link.name}
                                        </Link>
                                    )
                                })}
                            </nav>
                        </motion.aside>
                    </>
                )}
            </AnimatePresence>

            {/* Main Content */}
            <main className="flex-1 lg:ml-64 pt-16 lg:pt-0 min-h-screen">
                <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">
                    <Outlet />
                </div>
            </main>
        </div>
    )
}
