import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle, XCircle, ArrowRight, Trophy, RotateCcw, Zap } from 'lucide-react'
import GlassCard from '../components/GlassCard'
import ProgressBar from '../components/ProgressBar'

const questions = [
    {
        id: 1,
        question: 'What is the derivative of x²?',
        options: ['x', '2x', '2x²', 'x/2'],
        correct: 1,
        explanation: 'The power rule states: d/dx(xⁿ) = nxⁿ⁻¹. So d/dx(x²) = 2x¹ = 2x',
    },
    {
        id: 2,
        question: 'Which planet is known as the Red Planet?',
        options: ['Venus', 'Jupiter', 'Mars', 'Saturn'],
        correct: 2,
        explanation: 'Mars is called the Red Planet because of iron oxide (rust) on its surface.',
    },
    {
        id: 3,
        question: 'What does HTML stand for?',
        options: ['Hyper Text Makeup Language', 'Hyper Text Markup Language', 'High Tech Modern Language', 'Home Tool Markup Language'],
        correct: 1,
        explanation: 'HTML stands for HyperText Markup Language, the standard language for creating web pages.',
    },
    {
        id: 4,
        question: 'What is the powerhouse of the cell?',
        options: ['Nucleus', 'Ribosome', 'Mitochondria', 'Golgi body'],
        correct: 2,
        explanation: 'Mitochondria generate most of the cell\'s ATP (energy), earning them the nickname "powerhouse."',
    },
    {
        id: 5,
        question: 'Which keyword is used to declare a variable in Python?',
        options: ['var', 'let', 'dim', 'No keyword needed'],
        correct: 3,
        explanation: 'In Python, you don\'t need a keyword to declare variables. Just assign: x = 10',
    },
]

export default function Quiz() {
    const [current, setCurrent] = useState(0)
    const [selected, setSelected] = useState(null)
    const [answered, setAnswered] = useState(false)
    const [score, setScore] = useState(0)
    const [finished, setFinished] = useState(false)
    const [answers, setAnswers] = useState([])

    const q = questions[current]

    const handleSelect = (idx) => {
        if (answered) return
        setSelected(idx)
        setAnswered(true)
        const isCorrect = idx === q.correct
        if (isCorrect) setScore(s => s + 1)
        setAnswers(prev => [...prev, { question: q.question, selected: idx, correct: q.correct, isCorrect }])
    }

    const handleNext = () => {
        if (current + 1 >= questions.length) {
            setFinished(true)
        } else {
            setCurrent(c => c + 1)
            setSelected(null)
            setAnswered(false)
        }
    }

    const handleRestart = () => {
        setCurrent(0)
        setSelected(null)
        setAnswered(false)
        setScore(0)
        setFinished(false)
        setAnswers([])
    }

    if (finished) {
        const pct = Math.round((score / questions.length) * 100)
        return (
            <div className="max-w-2xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                >
                    <GlassCard hover={false} className="text-center">
                        <div className="mb-6">
                            <div className="w-20 h-20 rounded-full gradient-purple-blue flex items-center justify-center mx-auto mb-4 animate-pulse-glow">
                                <Trophy className="w-10 h-10 text-white" />
                            </div>
                            <h1 className="text-3xl font-bold font-[Poppins] mb-2">Quiz Complete!</h1>
                            <p className="text-gray-400">Here's how you did</p>
                        </div>

                        <div className="grid grid-cols-3 gap-4 mb-6">
                            <div className="bg-white/5 rounded-xl p-4">
                                <p className="text-3xl font-bold gradient-text">{score}/{questions.length}</p>
                                <p className="text-xs text-gray-500 mt-1">Correct</p>
                            </div>
                            <div className="bg-white/5 rounded-xl p-4">
                                <p className="text-3xl font-bold text-white">{pct}%</p>
                                <p className="text-xs text-gray-500 mt-1">Score</p>
                            </div>
                            <div className="bg-white/5 rounded-xl p-4">
                                <p className="text-3xl font-bold text-yellow-400">+{score * 10}</p>
                                <p className="text-xs text-gray-500 mt-1">Coins 🪙</p>
                            </div>
                        </div>

                        {pct >= 80 && (
                            <div className="bg-green-500/10 border border-green-500/20 rounded-xl p-4 mb-6">
                                <p className="text-green-400 font-semibold flex items-center justify-center gap-2">
                                    <Zap className="w-4 h-4" /> Excellent! You earned a bonus 50 coins! 🎉
                                </p>
                            </div>
                        )}

                        {/* Answer Review */}
                        <div className="space-y-4 mb-8 text-left">
                            {answers.map((a, i) => (
                                <div key={i} className={`p-4 rounded-3xl border ${a.isCorrect ? 'bg-green-500/5 border-green-500/20' : 'bg-red-500/5 border-red-500/20'
                                    }`}>
                                    <div className="flex items-start gap-2">
                                        {a.isCorrect
                                            ? <CheckCircle className="w-4 h-4 text-green-400 flex-shrink-0 mt-0.5" />
                                            : <XCircle className="w-4 h-4 text-red-400 flex-shrink-0 mt-0.5" />
                                        }
                                        <div>
                                            <p className="text-sm text-gray-300">{a.question}</p>
                                            {!a.isCorrect && (
                                                <p className="text-xs text-gray-500 mt-1">
                                                    Correct: {questions[i].options[a.correct]}
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <button onClick={handleRestart} className="btn-primary inline-flex items-center gap-2">
                            <RotateCcw className="w-4 h-4" />
                            Try Again
                        </button>
                    </GlassCard>
                </motion.div>
            </div>
        )
    }

    return (
        <div className="max-w-2xl mx-auto">
            {/* Progress */}
            <div className="mb-6">
                <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-400">Question {current + 1} of {questions.length}</span>
                    <span className="text-sm text-purple-400 font-medium">{score} correct</span>
                </div>
                <ProgressBar value={current + 1} max={questions.length} color="purple" size="sm" showLabel={false} />
            </div>

            {/* Question Card */}
            <AnimatePresence mode="wait">
                <motion.div
                    key={current}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                >
                    <GlassCard hover={false}>
                        <h2 className="text-xl font-semibold text-white mb-6">{q.question}</h2>

                        <div className="space-y-3">
                            {q.options.map((opt, idx) => {
                                let style = 'border-white/10 hover:border-purple-500/30 hover:bg-purple-500/5'
                                if (answered) {
                                    if (idx === q.correct) style = 'border-green-500/50 bg-green-500/10'
                                    else if (idx === selected) style = 'border-red-500/50 bg-red-500/10'
                                    else style = 'border-white/5 opacity-50'
                                } else if (idx === selected) {
                                    style = 'border-purple-500/50 bg-purple-500/10'
                                }

                                return (
                                    <button
                                        key={idx}
                                        onClick={() => handleSelect(idx)}
                                        disabled={answered}
                                        className={`w-full text-left p-5 rounded-2xl border transition-all duration-300 flex items-center gap-4 ${style}`}
                                    >
                                        <span className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold ${answered && idx === q.correct ? 'bg-green-500/20 text-green-400' :
                                            answered && idx === selected ? 'bg-red-500/20 text-red-400' :
                                                'bg-white/5 text-gray-400'
                                            }`}>
                                            {String.fromCharCode(65 + idx)}
                                        </span>
                                        <span className={`text-sm ${answered && idx === q.correct ? 'text-green-400' :
                                            answered && idx === selected ? 'text-red-400' :
                                                'text-gray-300'
                                            }`}>
                                            {opt}
                                        </span>
                                        {answered && idx === q.correct && <CheckCircle className="w-5 h-5 text-green-400 ml-auto" />}
                                        {answered && idx === selected && idx !== q.correct && <XCircle className="w-5 h-5 text-red-400 ml-auto" />}
                                    </button>
                                )
                            })}
                        </div>

                        {/* Explanation */}
                        {answered && (
                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="mt-6 p-5 rounded-2xl bg-blue-500/5 border border-blue-500/20"
                            >
                                <p className="text-sm text-blue-300">💡 {q.explanation}</p>
                            </motion.div>
                        )}

                        {/* Next Button */}
                        {answered && (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="mt-6 flex justify-end"
                            >
                                <button onClick={handleNext} className="btn-primary flex items-center gap-2">
                                    {current + 1 >= questions.length ? 'See Results' : 'Next Question'}
                                    <ArrowRight className="w-4 h-4" />
                                </button>
                            </motion.div>
                        )}
                    </GlassCard>
                </motion.div>
            </AnimatePresence>
        </div>
    )
}
