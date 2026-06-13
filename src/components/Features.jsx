import { MessageSquare, CalendarDays, BarChart3, Coins, FileCheck, Award, Sparkles, BookOpen } from 'lucide-react'
import ScrollReveal from './ScrollReveal'
import GlassCard from './GlassCard'

const features = [
    {
        icon: MessageSquare,
        title: 'AI O\'qituvchi',
        description: 'Shaxsiy AI tutor bilan istalgan vaqtda suhbatlashing. Tushuntirishlar, misollar va mashqlar oling.',
        color: 'text-purple-400',
        glow: 'bg-purple-500/10 border border-purple-500/10',
        gradient: 'from-purple-500/20 to-purple-500/0',
    },
    {
        icon: CalendarDays,
        title: 'Aqlli O\'quv Reja',
        description: 'AI sizning maqsadlaringiz, tezligingiz va o\'rganish uslubingizga asosan shaxsiy rejalar tuzadi.',
        color: 'text-blue-400',
        glow: 'bg-blue-500/10 border border-blue-500/10',
        gradient: 'from-blue-500/20 to-blue-500/0',
    },
    {
        icon: BarChart3,
        title: 'Progress Tracking',
        description: 'Kundalik testlar va batafsil analitika sizning o\'sishingizni ko\'rsatadi. Kuchli va zaif tomonlarni kuzating.',
        color: 'text-cyan-400',
        glow: 'bg-cyan-500/10 border border-cyan-500/10',
        gradient: 'from-cyan-500/20 to-cyan-500/0',
    },
    {
        icon: Coins,
        title: 'Gamifikatsiya',
        description: 'Kundalik o\'qish davomiyligi uchun tangalar va mukofotlar to\'plang. Reyting jadvallarida raqobatlashing.',
        color: 'text-yellow-400',
        glow: 'bg-yellow-500/10 border border-yellow-500/10',
        gradient: 'from-yellow-500/20 to-yellow-500/0',
    },
    {
        icon: FileCheck,
        title: 'Mock Imtihonlar',
        description: 'Haqiqiy imtihon sharoitlarini simulyatsiya qiling. Vaqt chegarasi va batafsil tahlil bilan testlar.',
        color: 'text-green-400',
        glow: 'bg-green-500/10 border border-green-500/10',
        gradient: 'from-green-500/20 to-green-500/0',
    },
    {
        icon: Award,
        title: 'Sertifikatlar',
        description: 'Kursni tugatgandan so\'ng tasdiqlangan sertifikatlar oling. Yutuqlaringizni profilingizda ko\'rsating.',
        color: 'text-rose-400',
        glow: 'bg-rose-500/10 border border-rose-500/10',
        gradient: 'from-rose-500/20 to-rose-500/0',
    },
]

export default function Features() {
    return (
        <section className="py-40 relative">
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-500/20 to-transparent" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <ScrollReveal>
                    <div className="text-center mb-32">
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-purple-500/20 mb-12">
                            <Sparkles className="w-4 h-4 text-purple-400" />
                            <span className="text-sm text-purple-300 font-medium">Xususiyatlar</span>
                        </div>
                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-[Outfit] mb-5">
                            Muvaffaqiyat uchun{' '}
                            <span className="gradient-text">barcha kerakli vositalar</span>
                        </h2>
                        <p className="text-gray-400 max-w-2xl mx-auto text-lg">
                            Zamonaviy AI texnologiyalari bilan shaxsiylashtirilgan, qiziqarli va samarali ta'lim tajribasi.
                        </p>
                    </div>
                </ScrollReveal>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {features.map((feature, i) => (
                        <ScrollReveal key={i} delay={i * 0.08}>
                            <GlassCard className="h-full group relative overflow-hidden">
                                <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl ${feature.gradient} rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                                <div className="relative">
                                    <div className={`w-14 h-14 rounded-2xl ${feature.glow} flex items-center justify-center mb-5 group-hover:scale-110 transition-all duration-300`}>
                                        <feature.icon className={`w-7 h-7 ${feature.color}`} />
                                    </div>
                                    <h3 className="text-lg font-semibold text-white mb-2.5 font-[Outfit]">{feature.title}</h3>
                                    <p className="text-gray-400 text-sm leading-relaxed">{feature.description}</p>
                                </div>
                            </GlassCard>
                        </ScrollReveal>
                    ))}
                </div>
            </div>
        </section>
    )
}
