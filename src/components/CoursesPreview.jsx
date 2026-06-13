import { Link } from 'react-router-dom'
import { Star, Users, Clock, ArrowRight, BookOpen } from 'lucide-react'
import ScrollReveal from './ScrollReveal'
import ProgressBar from './ProgressBar'

const categories = [
    {
        name: 'Matematika',
        emoji: '📐',
        gradient: 'from-purple-600 to-indigo-600',
        courses: [
            { title: 'Algebra asoslari', rating: 4.8, students: '12K', level: 'Boshlang\'ich', progress: 65, hours: 24 },
            { title: 'Geometriya (Kengaytirilgan)', rating: 4.7, students: '8K', level: 'Murakkab', progress: 30, hours: 32 },
        ],
    },
    {
        name: 'Fan',
        emoji: '🔬',
        gradient: 'from-blue-600 to-cyan-600',
        courses: [
            { title: 'Fizika: Mexanika', rating: 4.9, students: '15K', level: 'O\'rta', progress: 45, hours: 28 },
            { title: 'Organik Kimyo', rating: 4.6, students: '9K', level: 'Murakkab', progress: 20, hours: 36 },
        ],
    },
    {
        name: 'IT & Dasturlash',
        emoji: '💻',
        gradient: 'from-green-600 to-emerald-600',
        courses: [
            { title: 'Python Boshlang\'ichlar uchun', rating: 4.9, students: '25K', level: 'Boshlang\'ich', progress: 80, hours: 20 },
            { title: 'Web Dasturlash', rating: 4.8, students: '18K', level: 'O\'rta', progress: 55, hours: 40 },
        ],
    },
    {
        name: 'Tillar',
        emoji: '🌍',
        gradient: 'from-orange-500 to-red-600',
        courses: [
            { title: 'IELTS Tayyorlov Kursi', rating: 4.9, students: '20K', level: 'Barcha', progress: 40, hours: 30 },
            { title: 'CEFR B2 Ingliz tili', rating: 4.7, students: '14K', level: 'O\'rta', progress: 70, hours: 26 },
        ],
    },
]

const levelColors = {
    'Boshlang\'ich': 'text-green-400 bg-green-500/10 border-green-500/20',
    'O\'rta': 'text-yellow-400 bg-yellow-500/10 border-yellow-500/20',
    'Murakkab': 'text-red-400 bg-red-500/10 border-red-500/20',
    'Barcha': 'text-blue-400 bg-blue-500/10 border-blue-500/20',
}

export default function CoursesPreview() {
    return (
        <section className="py-40 relative">
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500/20 to-transparent" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <ScrollReveal>
                    <div className="text-center mb-32">
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-blue-500/20 mb-12">
                            <BookOpen className="w-4 h-4 text-blue-400" />
                            <span className="text-sm text-blue-300 font-medium">Kurslar</span>
                        </div>
                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-[Outfit] mb-5">
                            Kurs{' '}
                            <span className="gradient-text">kutubxonamizni</span> ko'ring
                        </h2>
                        <p className="text-gray-400 max-w-2xl mx-auto text-lg">
                            Matematikadan dasturlashgacha — o'rganish uslubingizga moslashtirilgan AI kurslarni toping.
                        </p>
                    </div>
                </ScrollReveal>

                <div className="space-y-24">
                    {categories.map((cat, ci) => (
                        <ScrollReveal key={ci} delay={ci * 0.08}>
                            <div>
                                <h3 className="text-xl font-bold text-white mb-5 flex items-center gap-3 font-[Outfit]">
                                    <span className="text-2xl">{cat.emoji}</span>
                                    {cat.name}
                                    <div className="h-px flex-1 bg-gradient-to-r from-white/10 to-transparent ml-2" />
                                </h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    {cat.courses.map((course, i) => (
                                        <div key={i} className="glass-card group cursor-pointer">
                                            <div className="flex items-start justify-between mb-4">
                                                <div className="flex-1">
                                                    <h4 className="text-white font-semibold group-hover:text-purple-400 transition-colors font-[Outfit]">
                                                        {course.title}
                                                    </h4>
                                                    <div className="flex items-center gap-4 mt-2.5 text-xs text-gray-400">
                                                        <span className="flex items-center gap-1">
                                                            <Star className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />
                                                            {course.rating}
                                                        </span>
                                                        <span className="flex items-center gap-1">
                                                            <Users className="w-3.5 h-3.5" />
                                                            {course.students}
                                                        </span>
                                                        <span className="flex items-center gap-1">
                                                            <Clock className="w-3.5 h-3.5" />
                                                            {course.hours} soat
                                                        </span>
                                                    </div>
                                                </div>
                                                <span className={`text-xs px-3 py-1.5 rounded-full border ${levelColors[course.level]}`}>
                                                    {course.level}
                                                </span>
                                            </div>
                                            <ProgressBar value={course.progress} size="sm" showLabel={false} />
                                            <p className="text-xs text-gray-500 mt-2">{course.progress}% bajarildi</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </ScrollReveal>
                    ))}
                </div>

                <ScrollReveal>
                    <div className="text-center mt-14">
                        <Link to="/courses" className="btn-primary group">
                            Barcha kurslarni ko'rish
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </Link>
                    </div>
                </ScrollReveal>
            </div>
        </section>
    )
}
