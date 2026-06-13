import { useState } from 'react'
import { Star, Calendar, Clock, MessageSquare, Video, ChevronRight, Check } from 'lucide-react'
import { motion } from 'framer-motion'
import ScrollReveal from '../components/ScrollReveal'
import GlassCard from '../components/GlassCard'

const teachers = [
    {
        name: 'Dr. Emily Carter',
        subject: 'Mathematics',
        rating: 4.9,
        reviews: 342,
        avatar: '👩‍🏫',
        bio: 'PhD in Applied Math. 10+ years of teaching experience. Specializes in calculus and linear algebra.',
        available: true,
        hourlyRate: 25,
        gradient: 'from-purple-600 to-indigo-600',
    },
    {
        name: 'Prof. James Lee',
        subject: 'Physics',
        rating: 4.8,
        reviews: 289,
        avatar: '👨‍🔬',
        bio: 'Former MIT researcher. Makes complex physics concepts simple and fun. Expert in mechanics and optics.',
        available: true,
        hourlyRate: 30,
        gradient: 'from-blue-600 to-cyan-600',
    },
    {
        name: 'Sarah Mitchell',
        subject: 'IELTS & English',
        rating: 4.9,
        reviews: 512,
        avatar: '👩‍💼',
        bio: 'Certified IELTS examiner with 8+ years of experience. Helped 1000+ students achieve Band 7+.',
        available: false,
        hourlyRate: 20,
        gradient: 'from-orange-500 to-red-600',
    },
    {
        name: 'Alex Chen',
        subject: 'Programming',
        rating: 4.7,
        reviews: 198,
        avatar: '👨‍💻',
        bio: 'Senior software engineer at Google. Teaches Python, JavaScript, and system design.',
        available: true,
        hourlyRate: 35,
        gradient: 'from-green-600 to-emerald-600',
    },
]

const timeSlots = ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00', '17:00', '19:00', '20:00']

export default function TeacherSupport() {
    const [selectedTeacher, setSelectedTeacher] = useState(null)
    const [selectedSlot, setSelectedSlot] = useState(null)
    const [bookingConfirmed, setBookingConfirmed] = useState(false)

    const handleBook = () => {
        if (selectedTeacher !== null && selectedSlot !== null) {
            setBookingConfirmed(true)
        }
    }

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <ScrollReveal>
                <div className="text-center mb-12">
                    <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-[Poppins] mb-4">
                        Learn with <span className="gradient-text">Expert Teachers</span>
                    </h1>
                    <p className="text-gray-400 max-w-2xl mx-auto text-lg">
                        Book 1-on-1 sessions with experienced teachers for personalized guidance and support.
                    </p>
                </div>
            </ScrollReveal>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Teachers List */}
                <div className="lg:col-span-2 space-y-4">
                    {teachers.map((teacher, i) => (
                        <ScrollReveal key={i} delay={i * 0.1}>
                            <div
                                onClick={() => { setSelectedTeacher(i); setSelectedSlot(null); setBookingConfirmed(false) }}
                                className={`glass rounded-2xl p-5 cursor-pointer transition-all duration-300 ${selectedTeacher === i ? 'border-purple-500/30 glow-purple' : 'card-hover'
                                    }`}
                            >
                                <div className="flex items-start gap-4">
                                    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${teacher.gradient} flex items-center justify-center text-2xl flex-shrink-0`}>
                                        {teacher.avatar}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center justify-between">
                                            <h3 className="text-white font-semibold">{teacher.name}</h3>
                                            <span className={`text-xs px-2 py-1 rounded-lg ${teacher.available
                                                    ? 'bg-green-500/10 text-green-400 border border-green-500/20'
                                                    : 'bg-red-500/10 text-red-400 border border-red-500/20'
                                                }`}>
                                                {teacher.available ? 'Available' : 'Busy'}
                                            </span>
                                        </div>
                                        <p className="text-purple-400 text-sm">{teacher.subject}</p>
                                        <p className="text-gray-400 text-sm mt-1 line-clamp-2">{teacher.bio}</p>
                                        <div className="flex items-center gap-4 mt-3 text-xs text-gray-400">
                                            <span className="flex items-center gap-1">
                                                <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                                                {teacher.rating} ({teacher.reviews})
                                            </span>
                                            <span className="text-white font-bold">${teacher.hourlyRate}/hr</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </ScrollReveal>
                    ))}
                </div>

                {/* Booking Panel */}
                <div className="lg:col-span-1">
                    <div className="sticky top-24">
                        <GlassCard hover={false}>
                            {selectedTeacher === null ? (
                                <div className="text-center py-8">
                                    <Calendar className="w-12 h-12 text-gray-600 mx-auto mb-3" />
                                    <p className="text-gray-400 text-sm">Select a teacher to book a session</p>
                                </div>
                            ) : bookingConfirmed ? (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="text-center py-6"
                                >
                                    <div className="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-4">
                                        <Check className="w-8 h-8 text-green-400" />
                                    </div>
                                    <h3 className="text-lg font-semibold text-white mb-2">Session Booked!</h3>
                                    <p className="text-gray-400 text-sm">
                                        {teachers[selectedTeacher].name} at {selectedSlot}
                                    </p>
                                    <p className="text-gray-500 text-xs mt-1">Tomorrow, April 11, 2026</p>
                                    <div className="mt-4 flex gap-2">
                                        <button className="btn-primary flex-1 !py-2 !text-sm flex items-center justify-center gap-1">
                                            <Video className="w-3 h-3" /> Join Meeting
                                        </button>
                                        <button className="btn-secondary flex-1 !py-2 !text-sm flex items-center justify-center gap-1">
                                            <MessageSquare className="w-3 h-3" /> Chat
                                        </button>
                                    </div>
                                </motion.div>
                            ) : (
                                <>
                                    <h3 className="text-sm font-semibold text-white mb-1">Book a Session</h3>
                                    <p className="text-xs text-gray-500 mb-4">
                                        with {teachers[selectedTeacher].name}
                                    </p>

                                    <p className="text-xs text-gray-400 mb-2 flex items-center gap-1">
                                        <Calendar className="w-3 h-3" /> Tomorrow, April 11, 2026
                                    </p>

                                    <div className="grid grid-cols-3 gap-2 mb-4">
                                        {timeSlots.map((slot) => (
                                            <button
                                                key={slot}
                                                onClick={() => setSelectedSlot(slot)}
                                                className={`py-2 rounded-lg text-xs font-medium transition-all ${selectedSlot === slot
                                                        ? 'gradient-purple-blue text-white'
                                                        : 'bg-white/5 text-gray-400 hover:bg-white/10'
                                                    }`}
                                            >
                                                {slot}
                                            </button>
                                        ))}
                                    </div>

                                    <div className="flex items-center justify-between text-sm mb-4 p-3 rounded-xl bg-white/5">
                                        <span className="text-gray-400">Session fee</span>
                                        <span className="text-white font-bold">${teachers[selectedTeacher].hourlyRate}</span>
                                    </div>

                                    <button
                                        onClick={handleBook}
                                        disabled={selectedSlot === null}
                                        className="btn-primary w-full !py-3 disabled:opacity-30 disabled:cursor-not-allowed disabled:transform-none disabled:shadow-none"
                                    >
                                        Confirm Booking
                                    </button>
                                </>
                            )}
                        </GlassCard>
                    </div>
                </div>
            </div>
        </div>
    )
}
