import { Award, Download, Share2 } from 'lucide-react'
import GlassCard from '../components/GlassCard'
import ScrollReveal from '../components/ScrollReveal'

export default function Certificate() {
    return (
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <ScrollReveal>
                <div className="text-center mb-12">
                    <h1 className="text-3xl sm:text-4xl font-bold font-[Poppins] mb-4">
                        Your <span className="gradient-text">Certificates</span>
                    </h1>
                    <p className="text-gray-400">Showcase your achievements and share them with the world.</p>
                </div>
            </ScrollReveal>

            {/* Certificate Preview */}
            <ScrollReveal>
                <div className="relative max-w-3xl mx-auto">
                    <div className="gradient-border rounded-3xl">
                        <div className="bg-gradient-to-br from-dark-800 to-dark-900 rounded-3xl p-1">
                            <div className="bg-gradient-to-br from-[#0f0f2e] to-[#1a1040] rounded-2xl p-8 sm:p-12 text-center relative overflow-hidden">
                                {/* Decorative elements */}
                                <div className="absolute top-0 left-0 w-32 h-32 border-t-2 border-l-2 border-purple-500/20 rounded-tl-2xl" />
                                <div className="absolute bottom-0 right-0 w-32 h-32 border-b-2 border-r-2 border-purple-500/20 rounded-br-2xl" />
                                <div className="absolute top-4 right-4 w-20 h-20 opacity-5">
                                    <Award className="w-full h-full text-purple-400" />
                                </div>

                                {/* Logo */}
                                <div className="flex items-center justify-center gap-2 mb-6">
                                    <Award className="w-8 h-8 text-purple-400" />
                                    <span className="text-2xl font-bold font-[Poppins] gradient-text">EduAI</span>
                                </div>

                                {/* Title */}
                                <p className="text-sm text-purple-400 tracking-widest uppercase mb-2">Certificate of Completion</p>
                                <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-purple-500 to-transparent mx-auto mb-6" />

                                {/* Recipient */}
                                <p className="text-gray-400 text-sm mb-1">This is to certify that</p>
                                <h2 className="text-3xl sm:text-4xl font-bold text-white font-[Poppins] mb-1">Alex Student</h2>
                                <div className="w-32 h-0.5 bg-gradient-to-r from-transparent via-white/20 to-transparent mx-auto mb-4" />

                                <p className="text-gray-400 text-sm mb-2">has successfully completed the course</p>
                                <h3 className="text-xl font-semibold gradient-text mb-4">"Python for Beginners"</h3>

                                <div className="flex items-center justify-center gap-6 text-xs text-gray-500 mb-6">
                                    <span>Score: <span className="text-white font-bold">95%</span></span>
                                    <span>|</span>
                                    <span>Date: <span className="text-white font-bold">April 10, 2026</span></span>
                                    <span>|</span>
                                    <span>ID: <span className="text-white font-bold">EDU-2026-PY-0847</span></span>
                                </div>

                                {/* QR Code placeholder */}
                                <div className="w-20 h-20 mx-auto mb-4 bg-white/5 rounded-xl flex items-center justify-center border border-white/10">
                                    <div className="grid grid-cols-4 gap-0.5">
                                        {Array.from({ length: 16 }).map((_, i) => (
                                            <div key={i} className={`w-3 h-3 rounded-sm ${Math.random() > 0.4 ? 'bg-purple-400' : 'bg-transparent'}`} />
                                        ))}
                                    </div>
                                </div>
                                <p className="text-[10px] text-gray-600">Scan to verify certificate</p>
                            </div>
                        </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center justify-center gap-4 mt-8">
                        <button className="btn-primary flex items-center gap-2">
                            <Download className="w-4 h-4" />
                            Download PDF
                        </button>
                        <button className="btn-secondary flex items-center gap-2">
                            <Share2 className="w-4 h-4" />
                            Share
                        </button>
                    </div>
                </div>
            </ScrollReveal>

            {/* Past Certificates */}
            <div className="mt-16">
                <h3 className="text-lg font-semibold text-white mb-6">All Certificates</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {[
                        { course: 'Python for Beginners', date: 'Apr 10, 2026', score: '95%', color: 'from-green-600 to-emerald-600' },
                        { course: 'Algebra Fundamentals', date: 'Mar 22, 2026', score: '88%', color: 'from-purple-600 to-indigo-600' },
                        { course: 'IELTS Writing', date: 'Feb 15, 2026', score: '92%', color: 'from-orange-500 to-red-600' },
                    ].map((cert, i) => (
                        <ScrollReveal key={i} delay={i * 0.1}>
                            <GlassCard className="cursor-pointer group">
                                <div className={`w-full h-2 rounded-full bg-gradient-to-r ${cert.color} mb-4`} />
                                <div className="flex items-start justify-between">
                                    <div>
                                        <h4 className="text-white font-semibold group-hover:text-purple-400 transition-colors">{cert.course}</h4>
                                        <p className="text-xs text-gray-500 mt-1">{cert.date}</p>
                                    </div>
                                    <span className="text-sm text-green-400 font-bold">{cert.score}</span>
                                </div>
                            </GlassCard>
                        </ScrollReveal>
                    ))}
                </div>
            </div>
        </div>
    )
}
