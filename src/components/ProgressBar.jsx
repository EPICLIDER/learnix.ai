import { motion } from 'framer-motion'

export default function ProgressBar({ value = 0, max = 100, color = 'purple', size = 'md', showLabel = true }) {
    const pct = Math.min((value / max) * 100, 100)

    const colors = {
        purple: 'from-purple-500 to-blue-500',
        cyan: 'from-cyan-400 to-blue-500',
        green: 'from-green-400 to-emerald-500',
        orange: 'from-orange-400 to-red-500',
        pink: 'from-pink-500 to-purple-500',
    }

    const sizes = {
        sm: 'h-1.5',
        md: 'h-2.5',
        lg: 'h-4',
    }

    return (
        <div className="w-full">
            {showLabel && (
                <div className="flex justify-between text-xs mb-1.5">
                    <span className="text-gray-400">{value}/{max}</span>
                    <span className="text-gray-400">{Math.round(pct)}%</span>
                </div>
            )}
            <div className={`w-full bg-white/5 rounded-full overflow-hidden ${sizes[size]}`}>
                <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${pct}%` }}
                    transition={{ duration: 1.2, ease: 'easeOut' }}
                    className={`h-full rounded-full bg-gradient-to-r ${colors[color]} relative overflow-hidden`}
                >
                    <div className="absolute inset-0 animate-shimmer" />
                </motion.div>
            </div>
        </div>
    )
}
