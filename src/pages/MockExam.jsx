import { useState, useEffect, useCallback } from 'react'
import { motion } from 'framer-motion'
import { Clock, CheckCircle, XCircle, AlertTriangle, BarChart3, ArrowRight, RotateCcw } from 'lucide-react'
import GlassCard from '../components/GlassCard'
import ProgressBar from '../components/ProgressBar'
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from 'recharts'

const examQuestions = [
    { id: 1, question: 'The integral of 2x dx is:', options: ['x² + C', '2x² + C', 'x + C', '2 + C'], correct: 0, subject: 'Math' },
    { id: 2, question: 'Newton\'s Second Law states:', options: ['F = ma', 'E = mc²', 'F = mv', 'P = IV'], correct: 0, subject: 'Physics' },
    { id: 3, question: 'Which data structure uses FIFO?', options: ['Stack', 'Queue', 'Tree', 'Graph'], correct: 1, subject: 'CS' },
    { id: 4, question: 'The chemical formula of water is:', options: ['CO₂', 'NaCl', 'H₂O', 'O₂'], correct: 2, subject: 'Chemistry' },
    { id: 5, question: 'What is the capital of France?', options: ['London', 'Berlin', 'Madrid', 'Paris'], correct: 3, subject: 'General' },
    { id: 6, question: 'Which sorting algorithm has O(n log n) average case?', options: ['Bubble Sort', 'Merge Sort', 'Selection Sort', 'Insertion Sort'], correct: 1, subject: 'CS' },
    { id: 7, question: 'DNA stands for:', options: ['Deoxyribonucleic Acid', 'Dinitrogen Acid', 'Dynamic Network Array', 'Data Node Architecture'], correct: 0, subject: 'Biology' },
    { id: 8, question: 'The speed of light is approximately:', options: ['300 km/s', '300,000 km/s', '3,000 km/s', '30,000 km/s'], correct: 1, subject: 'Physics' },
]

export default function MockExam() {
    const [started, setStarted] = useState(false)
    const [currentQ, setCurrentQ] = useState(0)
    const [answers, setAnswers] = useState({})
    const [timeLeft, setTimeLeft] = useState(600) // 10 min
    const [finished, setFinished] = useState(false)

    useEffect(() => {
        if (!started || finished) return
        const timer = setInterval(() => {
            setTimeLeft(prev => {
                if (prev <= 1) { setFinished(true); return 0 }
                return prev - 1
            })
        }, 1000)
        return () => clearInterval(timer)
    }, [started, finished])

    const formatTime = (s) => `${Math.floor(s / 60).toString().padStart(2, '0')}:${(s % 60).toString().padStart(2, '0')}`

    const handleAnswer = (qIdx, optIdx) => {
        setAnswers(prev => ({ ...prev, [qIdx]: optIdx }))
    }

    const handleFinish = () => setFinished(true)

    const score = Object.entries(answers).reduce((acc, [qIdx, optIdx]) =>
        acc + (examQuestions[qIdx].correct === optIdx ? 1 : 0), 0
    )

    // Start Screen
    if (!started) {
        return (
            <div className="max-w-2xl mx-auto">
                <GlassCard hover={false} className="text-center">
                    <div className="w-16 h-16 rounded-2xl gradient-purple-blue flex items-center justify-center mx-auto mb-4">
                        <Clock className="w-8 h-8 text-white" />
                    </div>
                    <h1 className="text-3xl font-bold font-[Poppins] mb-2">Mock Exam</h1>
                    <p className="text-gray-400 mb-6">Test your knowledge with a timed, simulated exam environment.</p>

                    <div className="grid grid-cols-3 gap-4 mb-8">
                        <div className="bg-white/5 rounded-xl p-4">
                            <p className="text-2xl font-bold text-white">{examQuestions.length}</p>
                            <p className="text-xs text-gray-500">Questions</p>
                        </div>
                        <div className="bg-white/5 rounded-xl p-4">
                            <p className="text-2xl font-bold text-white">10:00</p>
                            <p className="text-xs text-gray-500">Minutes</p>
                        </div>
                        <div className="bg-white/5 rounded-xl p-4">
                            <p className="text-2xl font-bold text-white">Mixed</p>
                            <p className="text-xs text-gray-500">Subjects</p>
                        </div>
                    </div>

                    <div className="bg-yellow-500/5 border border-yellow-500/20 rounded-xl p-4 mb-6 text-left">
                        <p className="text-yellow-400 text-sm flex items-start gap-2">
                            <AlertTriangle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                            Once started, the timer cannot be paused. Make sure you're ready.
                        </p>
                    </div>

                    <button onClick={() => setStarted(true)} className="btn-primary text-lg px-8 py-4 inline-flex items-center gap-2">
                        Start Exam
                        <ArrowRight className="w-5 h-5" />
                    </button>
                </GlassCard>
            </div>
        )
    }

    // Results Screen
    if (finished) {
        const pct = Math.round((score / examQuestions.length) * 100)
        const subjectScores = {}
        examQuestions.forEach((q, i) => {
            if (!subjectScores[q.subject]) subjectScores[q.subject] = { correct: 0, total: 0 }
            subjectScores[q.subject].total++
            if (answers[i] === q.correct) subjectScores[q.subject].correct++
        })

        const pieData = [
            { name: 'Correct', value: score, color: '#22c55e' },
            { name: 'Incorrect', value: examQuestions.length - score, color: '#ef4444' },
        ]

        const barData = Object.entries(subjectScores).map(([name, data]) => ({
            name,
            score: Math.round((data.correct / data.total) * 100),
        }))

        return (
            <div className="max-w-3xl mx-auto space-y-6">
                <GlassCard hover={false} className="text-center">
                    <h1 className="text-3xl font-bold font-[Poppins] mb-2">Exam Results</h1>
                    <p className="text-gray-400">Time used: {formatTime(600 - timeLeft)}</p>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 my-8">
                        <div>
                            <div className="h-40">
                                <ResponsiveContainer width="100%" height="100%">
                                    <PieChart>
                                        <Pie data={pieData} innerRadius={40} outerRadius={60} paddingAngle={5} dataKey="value">
                                            {pieData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                                        </Pie>
                                    </PieChart>
                                </ResponsiveContainer>
                            </div>
                            <p className="text-sm text-gray-400">Score Distribution</p>
                        </div>
                        <div className="flex flex-col items-center justify-center">
                            <p className="text-5xl font-bold gradient-text">{pct}%</p>
                            <p className="text-gray-400 mt-2">Overall Score</p>
                            <p className="text-sm mt-1">
                                {pct >= 80 ? <span className="text-green-400">Excellent! 🎉</span> :
                                    pct >= 60 ? <span className="text-yellow-400">Good job! 👍</span> :
                                        <span className="text-red-400">Keep practicing! 💪</span>}
                            </p>
                        </div>
                        <div className="flex flex-col items-center justify-center gap-2">
                            <div className="text-sm space-y-2 w-full">
                                <div className="flex items-center justify-between">
                                    <span className="text-gray-400">Correct</span>
                                    <span className="text-green-400 font-bold">{score}</span>
                                </div>
                                <div className="flex items-center justify-between">
                                    <span className="text-gray-400">Incorrect</span>
                                    <span className="text-red-400 font-bold">{examQuestions.length - score}</span>
                                </div>
                                <div className="flex items-center justify-between">
                                    <span className="text-gray-400">Coins Earned</span>
                                    <span className="text-yellow-400 font-bold">+{score * 15} 🪙</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </GlassCard>

                {/* Subject Breakdown */}
                <GlassCard hover={false}>
                    <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
                        <BarChart3 className="w-4 h-4 text-purple-400" /> Subject Performance
                    </h3>
                    <div className="h-48">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={barData}>
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#6b7280', fontSize: 12 }} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#6b7280', fontSize: 12 }} domain={[0, 100]} />
                                <Bar dataKey="score" radius={[8, 8, 0, 0]} fill="#9333ea" />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </GlassCard>

                <div className="text-center">
                    <button onClick={() => { setStarted(false); setFinished(false); setAnswers({}); setCurrentQ(0); setTimeLeft(600) }}
                        className="btn-primary inline-flex items-center gap-2">
                        <RotateCcw className="w-4 h-4" /> Retry Exam
                    </button>
                </div>
            </div>
        )
    }

    // Exam Screen
    const q = examQuestions[currentQ]
    return (
        <div className="max-w-3xl mx-auto">
            {/* Timer + Navigation */}
            <div className="flex items-center justify-between mb-6">
                <div className={`flex items-center gap-2 px-4 py-2 rounded-xl glass ${timeLeft < 60 ? 'border-red-500/30 animate-pulse' : ''}`}>
                    <Clock className={`w-4 h-4 ${timeLeft < 60 ? 'text-red-400' : 'text-purple-400'}`} />
                    <span className={`font-mono font-bold ${timeLeft < 60 ? 'text-red-400' : 'text-white'}`}>
                        {formatTime(timeLeft)}
                    </span>
                </div>
                <span className="text-sm text-gray-400">{Object.keys(answers).length}/{examQuestions.length} answered</span>
            </div>

            {/* Question Grid */}
            <div className="flex flex-wrap gap-2 mb-6">
                {examQuestions.map((_, i) => (
                    <button
                        key={i}
                        onClick={() => setCurrentQ(i)}
                        className={`w-9 h-9 rounded-lg text-xs font-bold transition-all ${i === currentQ ? 'gradient-purple-blue text-white' :
                                answers[i] !== undefined ? 'bg-purple-500/20 text-purple-400 border border-purple-500/20' :
                                    'bg-white/5 text-gray-400 hover:bg-white/10'
                            }`}
                    >
                        {i + 1}
                    </button>
                ))}
            </div>

            {/* Question */}
            <GlassCard hover={false}>
                <div className="flex items-center gap-2 mb-4">
                    <span className="text-xs px-2 py-1 rounded-lg bg-purple-500/10 text-purple-400">{q.subject}</span>
                    <span className="text-xs text-gray-500">Question {currentQ + 1} of {examQuestions.length}</span>
                </div>

                <h2 className="text-xl font-semibold text-white mb-6">{q.question}</h2>

                <div className="space-y-3">
                    {q.options.map((opt, idx) => (
                        <button
                            key={idx}
                            onClick={() => handleAnswer(currentQ, idx)}
                            className={`w-full text-left p-4 rounded-xl border transition-all duration-300 flex items-center gap-3 ${answers[currentQ] === idx
                                    ? 'border-purple-500/50 bg-purple-500/10'
                                    : 'border-white/10 hover:border-purple-500/30 hover:bg-purple-500/5'
                                }`}
                        >
                            <span className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold ${answers[currentQ] === idx ? 'bg-purple-500/20 text-purple-400' : 'bg-white/5 text-gray-400'
                                }`}>
                                {String.fromCharCode(65 + idx)}
                            </span>
                            <span className="text-sm text-gray-300">{opt}</span>
                        </button>
                    ))}
                </div>

                <div className="flex justify-between mt-6">
                    <button
                        onClick={() => setCurrentQ(c => Math.max(0, c - 1))}
                        disabled={currentQ === 0}
                        className="btn-secondary !py-2 !px-4 !text-sm disabled:opacity-30"
                    >
                        Previous
                    </button>
                    {currentQ + 1 < examQuestions.length ? (
                        <button onClick={() => setCurrentQ(c => c + 1)} className="btn-primary !py-2 !px-4 !text-sm flex items-center gap-1">
                            Next <ArrowRight className="w-3 h-3" />
                        </button>
                    ) : (
                        <button onClick={handleFinish} className="btn-primary !py-2 !px-4 !text-sm bg-green-600 hover:bg-green-500">
                            Submit Exam
                        </button>
                    )}
                </div>
            </GlassCard>
        </div>
    )
}
