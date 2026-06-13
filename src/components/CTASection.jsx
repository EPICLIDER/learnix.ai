import { Link } from 'react-router-dom'
import { ArrowRight, Sparkles, Rocket } from 'lucide-react'
import ScrollReveal from './ScrollReveal'

export default function CTASection() {
    return (
        <section className="py-40 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-900/8 to-transparent" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-purple-600/8 rounded-full blur-[180px]" />

            <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <ScrollReveal>
                    <div className="glass-strong rounded-3xl p-10 sm:p-14 lg:p-20 gradient-border relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-purple-500/10 to-transparent rounded-full blur-3xl" />
                        <div className="absolute bottom-0 left-0 w-48 h-48 bg-gradient-to-tr from-blue-500/10 to-transparent rounded-full blur-3xl" />

                        <div className="relative">
                            <div className="w-16 h-16 rounded-2xl gradient-purple-blue flex items-center justify-center mx-auto mb-6 animate-pulse-glow">
                                <Rocket className="w-8 h-8 text-white" />
                            </div>
                            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-[Outfit] mb-5">
                                O'qishingizni{' '}
                                <span className="gradient-text">o'zgatirishga</span>{' '}
                                tayyormisiz?
                            </h2>
                            <p className="text-gray-400 text-lg mb-10 max-w-2xl mx-auto leading-relaxed">
                                50,000+ o'quvchilarga qo'shiling va Learnix AI bilan aqlli o'qishni boshlang.
                                Bepul hisobingizni bugun oching — kredit karta kerak emas.
                            </p>
                            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                                <Link to="/courses" className="btn-primary text-lg px-10 py-4 group animate-pulse-glow">
                                    <Sparkles className="w-5 h-5" />
                                    Bepul boshlash
                                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                </Link>
                                <Link to="/teachers" className="btn-secondary text-lg px-10 py-4">
                                    O'qituvchi bilan gaplashing
                                </Link>
                            </div>
                        </div>
                    </div>
                </ScrollReveal>
            </div>
        </section>
    )
}
