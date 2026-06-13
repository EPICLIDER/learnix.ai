import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Play, Rocket, Star } from 'lucide-react'
import AnimatedBackground from './AnimatedBackground'

export default function Hero() {
    return (
        <section className="relative min-h-[95vh] flex items-center overflow-hidden noise-overlay">
            {/* Animated gradient orbs */}
            <div className="absolute top-1/4 -left-20 w-[500px] h-[500px] bg-purple-600/15 rounded-full blur-[150px] animate-morph" />
            <div className="absolute bottom-1/4 -right-20 w-[400px] h-[400px] bg-blue-600/15 rounded-full blur-[130px] animate-morph" style={{ animationDelay: '2s' }} />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-cyan-500/8 rounded-full blur-[120px] animate-morph" style={{ animationDelay: '4s' }} />

            {/* Orbiting elements */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px]">
                <div className="animate-orbit opacity-30">
                    <Star className="w-4 h-4 text-purple-400 fill-purple-400" />
                </div>
            </div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px]">
                <div className="animate-orbit opacity-20" style={{ animationDelay: '-7s', animationDuration: '25s' }}>
                    <Star className="w-3 h-3 text-cyan-400 fill-cyan-400" />
                </div>
            </div>

            <AnimatedBackground />

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-36 w-full">
                <div className="text-center max-w-4xl mx-auto">
                    {/* Badge */}
                    <motion.div
                        initial={{ opacity: 0, y: 20, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{ duration: 0.5 }}
                        className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full glass border border-purple-500/20 mb-14 cursor-pointer hover:border-purple-500/40 transition-colors"
                    >
                        <span className="relative flex h-2.5 w-2.5">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-400"></span>
                        </span>
                        <span className="text-sm text-gray-300 font-medium">AI bilan ta'lim platformasi</span>
                        <ArrowRight className="w-3.5 h-3.5 text-purple-400" />
                    </motion.div>

                    {/* Headline */}
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.1 }}
                        className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold font-[Outfit] leading-[1.1] mb-10"
                    >
                        Sizning shaxsiy{' '}
                        <span className="gradient-text">AI o'qituvchingiz</span>
                    </motion.h1>

                    {/* Subheadline */}
                    <motion.p
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.2 }}
                        className="text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto mb-12 leading-relaxed"
                    >
                        AI yordamida aqlli kurslar, testlar va shaxsiy o'quv rejalar bilan o'qing.
                        Har qanday fandan siz bilan birga rivojlanadigan adaptiv ta'lim.
                    </motion.p>

                    {/* CTAs */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.3 }}
                        className="flex flex-col sm:flex-row items-center justify-center gap-4"
                    >
                        <Link to="/courses" className="btn-primary text-lg px-10 py-4 group">
                            <Rocket className="w-5 h-5" />
                            Bepul boshlash
                            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </Link>
                        <Link to="/courses" className="btn-secondary text-lg px-10 py-4">
                            <Play className="w-5 h-5" />
                            Kurslarni ko'rish
                        </Link>
                    </motion.div>

                    {/* Stats */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.5 }}
                        className="mt-20 grid grid-cols-2 sm:grid-cols-4 gap-8 max-w-3xl mx-auto"
                    >
                        {[
                            { value: '50K+', label: 'Faol o\'quvchilar' },
                            { value: '200+', label: 'AI kurslar' },
                            { value: '95%', label: 'Muvaffaqiyat' },
                            { value: '4.9★', label: 'Reyting' },
                        ].map((stat, i) => (
                            <motion.div
                                key={i}
                                className="text-center group cursor-default"
                                whileHover={{ scale: 1.05 }}
                            >
                                <p className="text-3xl sm:text-4xl font-bold font-[Outfit] gradient-text">{stat.value}</p>
                                <p className="text-sm text-gray-500 mt-1.5">{stat.label}</p>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </div>

            {/* Bottom gradient fade */}
            <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-dark-950 to-transparent pointer-events-none" />
        </section>
    )
}
