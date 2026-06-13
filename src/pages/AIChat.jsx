import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Send, Bot, User, Sparkles, Lightbulb, BookOpen, Calculator } from 'lucide-react'

const sampleQuestions = [
    { icon: Calculator, text: 'Explain quadratic equations simply' },
    { icon: Lightbulb, text: 'How does photosynthesis work?' },
    { icon: BookOpen, text: 'Help me practice IELTS writing' },
]

const initialMessages = [
    {
        role: 'ai',
        content: "👋 Hi there! I'm your EduAI tutor. I can help you learn any subject — ask me anything about math, science, programming, languages, or any topic you're studying!",
    },
]

export default function AIChat() {
    const [messages, setMessages] = useState(initialMessages)
    const [input, setInput] = useState('')
    const [isTyping, setIsTyping] = useState(false)
    const messagesEndRef = useRef(null)

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
    }

    useEffect(scrollToBottom, [messages, isTyping])

    const aiResponses = {
        'explain quadratic equations simply': "Great question! 🎯\n\nA **quadratic equation** looks like this:\n\n**ax² + bx + c = 0**\n\nThink of it like throwing a ball in the air — the path it makes is a **parabola**, and the quadratic equation describes that curve!\n\n**Key points:**\n• The **x²** makes it curved (not a straight line)\n• It can have **0, 1, or 2 solutions** (where the curve crosses the x-axis)\n• We solve it using the **quadratic formula**:\n\n**x = (-b ± √(b²-4ac)) / 2a**\n\nWant me to work through an example? 📝",
        'how does photosynthesis work?': "Excellent question! 🌱\n\n**Photosynthesis** is how plants make their own food using sunlight. Think of it as a plant's kitchen!\n\n**The Recipe:**\n☀️ Sunlight + 💧 Water + 🌫️ CO₂ → 🍬 Glucose + 💨 Oxygen\n\n**Step by step:**\n1. **Light absorption** — Chlorophyll (green pigment) captures sunlight\n2. **Water splitting** — Water molecules are split using light energy\n3. **Carbon fixation** — CO₂ is converted into glucose (Calvin cycle)\n4. **Oxygen release** — O₂ is released as a byproduct\n\n**Fun fact:** A single large tree can produce enough oxygen for 2-4 people per year! 🌳\n\nWant to dive deeper into the light or dark reactions?",
        'help me practice ielts writing': "Of course! Let's practice IELTS Writing! ✍️\n\nHere's a **Task 2** practice question:\n\n---\n*\"Some people believe that technology has made our lives more complex. Others argue it has made life simpler. Discuss both views and give your own opinion.\"*\n\n---\n\n**Tips for a Band 7+ essay:**\n📌 Introduction: Paraphrase the question + state your position\n📌 Body 1: Discuss how technology adds complexity (2-3 points)\n📌 Body 2: Discuss how it simplifies life (2-3 points)\n📌 Conclusion: Restate your opinion + summarize\n\n**Key vocabulary to use:**\n• revolutionized, streamlined, unprecedented\n• information overload, digital dependency\n• efficiency, automation, connectivity\n\nWant me to write a sample paragraph to get you started?",
    }

    const handleSend = () => {
        if (!input.trim()) return
        const userMsg = input.trim()
        setMessages(prev => [...prev, { role: 'user', content: userMsg }])
        setInput('')
        setIsTyping(true)

        setTimeout(() => {
            const key = userMsg.toLowerCase()
            const response = aiResponses[key] || `That's a great question about "${userMsg}"! 🤔\n\nLet me break this down for you:\n\n**Key concepts:**\n• This topic is fundamental to understanding the broader subject\n• There are several important aspects to consider\n• Practice and repetition will help solidify this knowledge\n\nI'd recommend starting with the basics and building up. Would you like me to create a structured study plan for this topic? 📚`

            setIsTyping(false)
            setMessages(prev => [...prev, { role: 'ai', content: response }])
        }, 1500)
    }

    const handleQuestionClick = (text) => {
        setInput(text)
    }

    return (
        <div className="max-w-5xl mx-auto px-4 py-8">
            {/* Header */}
            <div className="text-center mb-8">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-purple-500/20 mb-4">
                    <Bot className="w-4 h-4 text-purple-400" />
                    <span className="text-sm text-gray-300">AI Teacher Chat</span>
                </div>
                <h1 className="text-3xl sm:text-4xl font-bold font-[Poppins]">
                    Ask <span className="gradient-text">Anything</span>
                </h1>
                <p className="text-gray-400 mt-2">Your AI tutor is ready to help you learn</p>
            </div>

            {/* Chat Container */}
            <div className="glass rounded-2xl overflow-hidden flex flex-col" style={{ height: 'calc(100vh - 300px)', minHeight: '500px' }}>
                {/* Messages */}
                <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-7">
                    <AnimatePresence>
                        {messages.map((msg, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.3 }}
                                className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
                            >
                                <div className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 ${msg.role === 'ai'
                                    ? 'bg-gradient-to-br from-purple-500 to-blue-500'
                                    : 'bg-gradient-to-br from-cyan-500 to-blue-500'
                                    }`}>
                                    {msg.role === 'ai'
                                        ? <Bot className="w-4 h-4 text-white" />
                                        : <User className="w-4 h-4 text-white" />
                                    }
                                </div>
                                <div className={`max-w-[80%] rounded-[28px] px-5 py-3.5 text-sm leading-relaxed whitespace-pre-line ${msg.role === 'ai'
                                    ? 'bg-white/5 text-gray-200 rounded-tl-[16px]'
                                    : 'gradient-purple-blue text-white rounded-tr-[16px]'
                                    }`}>
                                    {msg.content}
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>

                    {/* Typing Indicator */}
                    {isTyping && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="flex gap-3"
                        >
                            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center">
                                <Bot className="w-4 h-4 text-white" />
                            </div>
                            <div className="bg-white/5 rounded-2xl rounded-tl-md px-4 py-3 flex items-center gap-1.5">
                                <span className="w-2 h-2 rounded-full bg-purple-400" style={{ animation: 'typing-dot 1.4s infinite', animationDelay: '0s' }} />
                                <span className="w-2 h-2 rounded-full bg-purple-400" style={{ animation: 'typing-dot 1.4s infinite', animationDelay: '0.2s' }} />
                                <span className="w-2 h-2 rounded-full bg-purple-400" style={{ animation: 'typing-dot 1.4s infinite', animationDelay: '0.4s' }} />
                            </div>
                        </motion.div>
                    )}

                    <div ref={messagesEndRef} />
                </div>

                {/* Suggestions */}
                {messages.length <= 1 && (
                    <div className="px-4 sm:px-6 pb-2">
                        <div className="flex flex-wrap gap-2">
                            {sampleQuestions.map((q, i) => (
                                <button
                                    key={i}
                                    onClick={() => handleQuestionClick(q.text)}
                                    className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs text-gray-400 glass hover:border-purple-500/30 hover:text-purple-400 transition-all duration-300"
                                >
                                    <q.icon className="w-3 h-3" />
                                    {q.text}
                                </button>
                            ))}
                        </div>
                    </div>
                )}

                {/* Input */}
                <div className="p-4 border-t border-white/5">
                    <div className="flex items-center gap-2">
                        <div className="flex-1 relative">
                            <input
                                type="text"
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                                placeholder="Ask your AI teacher anything..."
                                className="w-full bg-white/5 text-white placeholder:text-gray-500 rounded-2xl px-5 py-3.5 pr-12 text-sm outline-none border border-white/5 focus:border-purple-500/30 transition-colors"
                            />
                            <Sparkles className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-600" />
                        </div>
                        <button
                            onClick={handleSend}
                            disabled={!input.trim()}
                            className="btn-primary !p-3 !rounded-xl disabled:opacity-30 disabled:cursor-not-allowed disabled:transform-none disabled:shadow-none"
                        >
                            <Send className="w-5 h-5" />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}
