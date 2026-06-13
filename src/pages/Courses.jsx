import { useState } from 'react'
import { Star, Users, Clock, Search, Filter, ArrowRight } from 'lucide-react'
import { motion } from 'framer-motion'
import ScrollReveal from '../components/ScrollReveal'
import ProgressBar from '../components/ProgressBar'

const allCourses = [
    { id: 1, title: 'Algebra Fundamentals', category: 'Math', rating: 4.8, students: '12K', level: 'Beginner', progress: 65, hours: 24, emoji: '📐', gradient: 'from-purple-600 to-indigo-600' },
    { id: 2, title: 'Advanced Geometry', category: 'Math', rating: 4.7, students: '8K', level: 'Advanced', progress: 30, hours: 32, emoji: '📐', gradient: 'from-purple-600 to-indigo-600' },
    { id: 3, title: 'Calculus I', category: 'Math', rating: 4.9, students: '10K', level: 'Intermediate', progress: 0, hours: 36, emoji: '📐', gradient: 'from-purple-600 to-indigo-600' },
    { id: 4, title: 'Physics: Mechanics', category: 'Science', rating: 4.9, students: '15K', level: 'Intermediate', progress: 45, hours: 28, emoji: '🔬', gradient: 'from-blue-600 to-cyan-600' },
    { id: 5, title: 'Organic Chemistry', category: 'Science', rating: 4.6, students: '9K', level: 'Advanced', progress: 20, hours: 36, emoji: '🔬', gradient: 'from-blue-600 to-cyan-600' },
    { id: 6, title: 'Biology: Cell Structure', category: 'Science', rating: 4.8, students: '11K', level: 'Beginner', progress: 0, hours: 20, emoji: '🔬', gradient: 'from-blue-600 to-cyan-600' },
    { id: 7, title: 'Python for Beginners', category: 'IT & Programming', rating: 4.9, students: '25K', level: 'Beginner', progress: 80, hours: 20, emoji: '💻', gradient: 'from-green-600 to-emerald-600' },
    { id: 8, title: 'Web Development', category: 'IT & Programming', rating: 4.8, students: '18K', level: 'Intermediate', progress: 55, hours: 40, emoji: '💻', gradient: 'from-green-600 to-emerald-600' },
    { id: 9, title: 'Data Science & ML', category: 'IT & Programming', rating: 4.7, students: '13K', level: 'Advanced', progress: 0, hours: 48, emoji: '💻', gradient: 'from-green-600 to-emerald-600' },
    { id: 10, title: 'IELTS Prep Course', category: 'Languages', rating: 4.9, students: '20K', level: 'All Levels', progress: 40, hours: 30, emoji: '🌍', gradient: 'from-orange-500 to-red-600' },
    { id: 11, title: 'CEFR B2 English', category: 'Languages', rating: 4.7, students: '14K', level: 'Intermediate', progress: 70, hours: 26, emoji: '🌍', gradient: 'from-orange-500 to-red-600' },
    { id: 12, title: 'Business English', category: 'Languages', rating: 4.8, students: '10K', level: 'Advanced', progress: 0, hours: 22, emoji: '🌍', gradient: 'from-orange-500 to-red-600' },
]

const categories = ['All', 'Math', 'Science', 'IT & Programming', 'Languages']

const levelColors = {
    Beginner: 'text-green-400 bg-green-500/10 border-green-500/20',
    Intermediate: 'text-yellow-400 bg-yellow-500/10 border-yellow-500/20',
    Advanced: 'text-red-400 bg-red-500/10 border-red-500/20',
    'All Levels': 'text-blue-400 bg-blue-500/10 border-blue-500/20',
}

export default function Courses() {
    const [activeCategory, setActiveCategory] = useState('All')
    const [search, setSearch] = useState('')

    const filtered = allCourses.filter(c => {
        const matchCat = activeCategory === 'All' || c.category === activeCategory
        const matchSearch = c.title.toLowerCase().includes(search.toLowerCase())
        return matchCat && matchSearch
    })

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            {/* Header */}
            <ScrollReveal>
                <div className="text-center mb-12">
                    <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-[Poppins] mb-4">
                        Explore <span className="gradient-text">Courses</span>
                    </h1>
                    <p className="text-gray-400 max-w-2xl mx-auto text-lg">
                        Choose from 200+ AI-enhanced courses across math, science, programming, and languages.
                    </p>
                </div>
            </ScrollReveal>

            {/* Search & Filter */}
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <div className="relative flex-1">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                    <input
                        type="text"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search courses..."
                        className="w-full bg-white/5 text-white placeholder:text-gray-500 rounded-xl pl-11 pr-4 py-3 text-sm outline-none border border-white/5 focus:border-purple-500/30 transition-colors"
                    />
                </div>
                <div className="flex gap-2 overflow-x-auto pb-2 sm:pb-0">
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setActiveCategory(cat)}
                            className={`px-4 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition-all duration-300 ${activeCategory === cat
                                ? 'bg-purple-500/20 text-purple-400 border border-purple-500/20'
                                : 'glass text-gray-400 hover:text-white'
                                }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>
            </div>

            {/* Courses Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                {filtered.map((course, i) => (
                    <motion.div
                        key={course.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.05 }}
                        className="glass rounded-2xl overflow-hidden card-hover group cursor-pointer"
                    >
                        {/* Card Header */}
                        <div className={`h-32 bg-gradient-to-br ${course.gradient} flex items-center justify-center relative overflow-hidden`}>
                            <span className="text-5xl">{course.emoji}</span>
                            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
                            <div className="absolute top-3 right-3">
                                <span className={`text-xs px-2 py-1 rounded-full border ${levelColors[course.level]}`}>
                                    {course.level}
                                </span>
                            </div>
                        </div>

                        {/* Card Body */}
                        <div className="p-5">
                            <h3 className="text-white font-semibold group-hover:text-purple-400 transition-colors mb-2">
                                {course.title}
                            </h3>
                            <div className="flex items-center gap-3 text-xs text-gray-400 mb-4">
                                <span className="flex items-center gap-1">
                                    <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                                    {course.rating}
                                </span>
                                <span className="flex items-center gap-1">
                                    <Users className="w-3 h-3" />
                                    {course.students}
                                </span>
                                <span className="flex items-center gap-1">
                                    <Clock className="w-3 h-3" />
                                    {course.hours}h
                                </span>
                            </div>
                            {course.progress > 0 && (
                                <ProgressBar value={course.progress} size="sm" color="purple" />
                            )}
                            {course.progress === 0 && (
                                <button className="w-full mt-2 py-2 rounded-xl text-sm text-purple-400 border border-purple-500/20 hover:bg-purple-500/10 transition-all flex items-center justify-center gap-1 group/btn">
                                    Start Course
                                    <ArrowRight className="w-3 h-3 group-hover/btn:translate-x-1 transition-transform" />
                                </button>
                            )}
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    )
}
