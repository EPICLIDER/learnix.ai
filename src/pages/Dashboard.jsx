import { motion } from 'framer-motion'
import {
    Flame, Coins, BookOpen, Trophy, TrendingUp, Clock, Star,
    Target, Zap, Award, ChevronRight
} from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts'
import GlassCard from '../components/GlassCard'
import ProgressBar from '../components/ProgressBar'

const progressData = [
    { day: 'Mon', score: 65 }, { day: 'Tue', score: 72 }, { day: 'Wed', score: 68 },
    { day: 'Thu', score: 80 }, { day: 'Fri', score: 85 }, { day: 'Sat', score: 78 },
    { day: 'Sun', score: 92 },
]

const recentActivity = [
    { action: 'Completed "Algebra Basics" lesson', time: '2 hours ago', icon: BookOpen, color: 'text-green-400' },
    { action: 'Scored 95% on Physics Quiz', time: '5 hours ago', icon: Trophy, color: 'text-yellow-400' },
    { action: 'Earned 50 coins for daily streak', time: '8 hours ago', icon: Coins, color: 'text-yellow-400' },
    { action: 'Started "Organic Chemistry" course', time: '1 day ago', icon: BookOpen, color: 'text-blue-400' },
    { action: 'Achieved Level 12!', time: '2 days ago', icon: Award, color: 'text-purple-400' },
]

const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
        return (
            <div className="glass rounded-lg px-3 py-2 text-xs">
                <p className="text-gray-400">{label}</p>
                <p className="text-purple-400 font-bold">{payload[0].value}%</p>
            </div>
        )
    }
    return null
}

export default function Dashboard() {
    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl sm:text-3xl font-bold font-[Poppins]">
                        Welcome back, <span className="gradient-text">Alex</span> 👋
                    </h1>
                    <p className="text-gray-400 mt-1">Keep up the great work! You're on fire today.</p>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 rounded-xl glass">
                    <Clock className="w-4 h-4 text-gray-400" />
                    <span className="text-sm text-gray-400">Today's Study: <span className="text-white font-semibold">2h 35m</span></span>
                </div>
            </div>

            {/* Profile Card + Stats */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Profile Card */}
                <GlassCard className="lg:col-span-1" hover={false}>
                    <div className="text-center">
                        <div className="w-20 h-20 rounded-2xl gradient-purple-blue flex items-center justify-center text-3xl mx-auto mb-3 animate-pulse-glow">
                            🎓
                        </div>
                        <h2 className="text-xl font-bold text-white">Alex Student</h2>
                        <p className="text-gray-400 text-sm mb-4">Level 12 Scholar</p>

                        {/* XP Progress */}
                        <div className="mb-4">
                            <div className="flex justify-between text-xs mb-1">
                                <span className="text-purple-400 font-medium">Level 12</span>
                                <span className="text-gray-500">Level 13</span>
                            </div>
                            <ProgressBar value={7500} max={10000} color="purple" size="md" showLabel={false} />
                            <p className="text-xs text-gray-500 mt-1">7,500 / 10,000 XP</p>
                        </div>

                        {/* Quick Stats */}
                        <div className="grid grid-cols-3 gap-2">
                            <div className="bg-white/5 rounded-xl p-3">
                                <Flame className="w-5 h-5 text-orange-400 mx-auto mb-1" />
                                <p className="text-lg font-bold text-white">7</p>
                                <p className="text-[10px] text-gray-500">Day Streak</p>
                            </div>
                            <div className="bg-white/5 rounded-xl p-3">
                                <Coins className="w-5 h-5 text-yellow-400 mx-auto mb-1" />
                                <p className="text-lg font-bold text-white">850</p>
                                <p className="text-[10px] text-gray-500">Coins</p>
                            </div>
                            <div className="bg-white/5 rounded-xl p-3">
                                <Star className="w-5 h-5 text-purple-400 mx-auto mb-1" />
                                <p className="text-lg font-bold text-white">24</p>
                                <p className="text-[10px] text-gray-500">Courses</p>
                            </div>
                        </div>
                    </div>
                </GlassCard>

                {/* Stats Grid */}
                <div className="lg:col-span-2 grid grid-cols-2 sm:grid-cols-4 gap-4">
                    {[
                        { label: 'Total XP', value: '7,500', icon: Zap, color: 'text-purple-400', bg: 'bg-purple-500/10' },
                        { label: 'Streak', value: '7 days', icon: Flame, color: 'text-orange-400', bg: 'bg-orange-500/10' },
                        { label: 'Courses', value: '24', icon: BookOpen, color: 'text-blue-400', bg: 'bg-blue-500/10' },
                        { label: 'Quizzes', value: '142', icon: Target, color: 'text-green-400', bg: 'bg-green-500/10' },
                    ].map((stat, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                        >
                            <GlassCard className="text-center">
                                <div className={`w-10 h-10 rounded-2xl ${stat.bg} flex items-center justify-center mx-auto mb-2`}>
                                    <stat.icon className={`w-5 h-5 ${stat.color}`} />
                                </div>
                                <p className="text-2xl font-bold text-white">{stat.value}</p>
                                <p className="text-xs text-gray-500 mt-1">{stat.label}</p>
                            </GlassCard>
                        </motion.div>
                    ))}

                    {/* Progress Chart */}
                    <div className="col-span-2 sm:col-span-4">
                        <GlassCard hover={false}>
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="text-sm font-semibold text-white flex items-center gap-2">
                                    <TrendingUp className="w-4 h-4 text-purple-400" />
                                    Weekly Progress
                                </h3>
                                <span className="text-xs text-green-400 bg-green-500/10 px-2 py-1 rounded-lg">+12% ↑</span>
                            </div>
                            <div className="h-48">
                                <ResponsiveContainer width="100%" height="100%">
                                    <AreaChart data={progressData}>
                                        <defs>
                                            <linearGradient id="progressGradient" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="5%" stopColor="#9333ea" stopOpacity={0.3} />
                                                <stop offset="95%" stopColor="#9333ea" stopOpacity={0} />
                                            </linearGradient>
                                        </defs>
                                        <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: '#6b7280', fontSize: 12 }} />
                                        <YAxis axisLine={false} tickLine={false} tick={{ fill: '#6b7280', fontSize: 12 }} domain={[50, 100]} />
                                        <Tooltip content={<CustomTooltip />} />
                                        <Area type="monotone" dataKey="score" stroke="#9333ea" strokeWidth={2} fill="url(#progressGradient)" />
                                    </AreaChart>
                                </ResponsiveContainer>
                            </div>
                        </GlassCard>
                    </div>
                </div>
            </div>

            {/* Recent Activity */}
            <GlassCard hover={false}>
                <h3 className="text-sm font-semibold text-white mb-4">Recent Activity</h3>
                <div className="space-y-3">
                    {recentActivity.map((item, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: i * 0.1 }}
                            className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/5 transition-colors group cursor-pointer"
                        >
                            <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center flex-shrink-0">
                                <item.icon className={`w-5 h-5 ${item.color}`} />
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className="text-sm text-gray-300 truncate">{item.action}</p>
                                <p className="text-xs text-gray-500">{item.time}</p>
                            </div>
                            <ChevronRight className="w-4 h-4 text-gray-600 group-hover:text-gray-400 transition-colors" />
                        </motion.div>
                    ))}
                </div>
            </GlassCard>

            {/* Coin Rewards */}
            <GlassCard hover={false}>
                <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
                    <Coins className="w-4 h-4 text-yellow-400" />
                    Today's Coin Rewards
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {[
                        { action: 'Daily Login', coins: '+10', done: true },
                        { action: 'Complete 1 Lesson', coins: '+25', done: true },
                        { action: 'Pass a Quiz (80%+)', coins: '+50', done: false },
                    ].map((reward, i) => (
                        <div key={i} className={`flex items-center justify-between p-4 rounded-3xl border ${reward.done ? 'bg-green-500/5 border-green-500/20' : 'bg-white/5 border-white/5'
                            }`}>
                            <div className="flex items-center gap-2">
                                {reward.done ? (
                                    <span className="w-5 h-5 rounded-full bg-green-500/20 flex items-center justify-center text-green-400 text-xs">✓</span>
                                ) : (
                                    <span className="w-5 h-5 rounded-full bg-white/10 flex items-center justify-center text-gray-500 text-xs">○</span>
                                )}
                                <span className={`text-sm ${reward.done ? 'text-green-400' : 'text-gray-400'}`}>{reward.action}</span>
                            </div>
                            <span className="text-yellow-400 text-sm font-bold">{reward.coins} 🪙</span>
                        </div>
                    ))}
                </div>
            </GlassCard>
        </div>
    )
}
