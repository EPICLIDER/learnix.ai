import { Star, Quote } from 'lucide-react'
import ScrollReveal from './ScrollReveal'

const testimonials = [
    {
        name: 'Dilnoza Karimova',
        role: 'Tibbiyot talabasi',
        avatar: '👩‍⚕️',
        text: 'Learnix AI mening imtihonlarga tayyorlanish usulimni butunlay o\'zgartirdi. AI tutor murakkab biologiya tushunchalarini har qanday darslikdan yaxshiroq tushuntiradi.',
        rating: 5,
    },
    {
        name: 'Jasur Aliyev',
        role: 'Dasturchi',
        avatar: '👨‍💻',
        text: 'Dasturlash kurslari ajoyib. Gamifikatsiya tizimi meni har kuni kod yozishga motivatsiya qiladi. 🔥',
        rating: 5,
    },
    {
        name: 'Madina Rashidova',
        role: 'IELTS talabasi',
        avatar: '👩‍🎓',
        text: 'Learnix AI tufayli IELTS da Band 8 oldim. Mock imtihonlar juda real va AI fikr-mulohazasi ajoyib.',
        rating: 5,
    },
    {
        name: 'Bobur Toshmatov',
        role: 'Maktab o\'qituvchisi',
        avatar: '👨‍🏫',
        text: 'Barcha o\'quvchilarimga Learnix AI ni tavsiya qilaman. Progress tracking har bir talabaning qayerda yordamga muhtojligini tushunishga yordam beradi.',
        rating: 5,
    },
]

export default function Testimonials() {
    return (
        <section className="py-40 relative">
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-500/20 to-transparent" />
            <div className="absolute inset-0 gradient-mesh opacity-30 pointer-events-none" />

            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <ScrollReveal>
                    <div className="text-center mb-32">
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-purple-500/20 mb-12">
                            <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                            <span className="text-sm text-purple-300 font-medium">Fikrlar</span>
                        </div>
                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-[Outfit] mb-5">
                            Butun dunyo bo'ylab{' '}
                            <span className="gradient-text">o'quvchilar sevadi</span>
                        </h2>
                    </div>
                </ScrollReveal>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {testimonials.map((t, i) => (
                        <ScrollReveal key={i} delay={i * 0.1}>
                            <div className="glass-card relative group h-full">
                                <Quote className="absolute top-6 right-6 w-10 h-10 text-purple-500/8 group-hover:text-purple-500/15 transition-colors duration-500" />
                                <div className="flex items-center gap-4 mb-5">
                                    <div className="w-14 h-14 rounded-2xl gradient-purple-blue flex items-center justify-center text-2xl shadow-lg shadow-purple-500/10">
                                        {t.avatar}
                                    </div>
                                    <div>
                                        <p className="text-white font-semibold font-[Outfit]">{t.name}</p>
                                        <p className="text-gray-500 text-sm">{t.role}</p>
                                    </div>
                                </div>
                                <p className="text-gray-300 text-sm leading-relaxed mb-5">{t.text}</p>
                                <div className="flex gap-1">
                                    {Array.from({ length: t.rating }).map((_, j) => (
                                        <Star key={j} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                                    ))}
                                </div>
                            </div>
                        </ScrollReveal>
                    ))}
                </div>
            </div>
        </section>
    )
}
