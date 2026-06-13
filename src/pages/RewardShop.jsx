import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Coins, ShoppingBag, Sparkles, Check, Lock, Star } from 'lucide-react'
import GlassCard from '../components/GlassCard'

const rewards = [
    {
        id: 1, name: 'Dark Pro Theme', description: 'Unlock exclusive dark purple theme', price: 200,
        emoji: '🎨', category: 'Themes', owned: true
    },
    {
        id: 2, name: 'Neon Avatar Frame', description: 'Animated neon glow frame for your avatar', price: 350,
        emoji: '✨', category: 'Cosmetic', owned: false
    },
    {
        id: 3, name: 'Double XP (24h)', description: 'Earn double XP for the next 24 hours', price: 500,
        emoji: '⚡', category: 'Boost', owned: false
    },
    {
        id: 4, name: 'Streak Shield', description: 'Protect your streak for one missed day', price: 300,
        emoji: '🛡️', category: 'Boost', owned: false
    },
    {
        id: 5, name: 'Custom Badge', description: 'Create a custom profile badge', price: 450,
        emoji: '🏅', category: 'Cosmetic', owned: false
    },
    {
        id: 6, name: 'AI Chat Pro', description: 'Unlock advanced AI tutor features for a week', price: 600,
        emoji: '🤖', category: 'Feature', owned: false
    },
    {
        id: 7, name: 'Galaxy Theme', description: 'Beautiful galaxy-inspired theme', price: 250,
        emoji: '🌌', category: 'Themes', owned: false
    },
    {
        id: 8, name: 'Certificate Gold Frame', description: 'Gold-plated frame for your certificates', price: 400,
        emoji: '🖼️', category: 'Cosmetic', owned: false
    },
]

const categories = ['All', 'Themes', 'Cosmetic', 'Boost', 'Feature']

export default function RewardShop() {
    const [activeCategory, setActiveCategory] = useState('All')
    const [coins] = useState(850)
    const [purchasedId, setPurchasedId] = useState(null)

    const filtered = rewards.filter(r => activeCategory === 'All' || r.category === activeCategory)

    const handlePurchase = (item) => {
        if (item.owned || coins < item.price) return
        setPurchasedId(item.id)
        setTimeout(() => setPurchasedId(null), 2000)
    }

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl sm:text-3xl font-bold font-[Poppins] flex items-center gap-2">
                        <ShoppingBag className="w-7 h-7 text-purple-400" />
                        Reward <span className="gradient-text">Shop</span>
                    </h1>
                    <p className="text-gray-400 mt-1 text-sm">Exchange your hard-earned coins for awesome rewards!</p>
                </div>
                <div className="flex items-center gap-2 px-5 py-3 rounded-xl glass-strong glow-purple">
                    <Coins className="w-5 h-5 text-yellow-400" />
                    <span className="text-lg font-bold text-yellow-400">{coins}</span>
                    <span className="text-sm text-gray-400">coins</span>
                </div>
            </div>

            {/* How to Earn */}
            <GlassCard hover={false}>
                <h3 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-yellow-400" />
                    How to Earn Coins
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {[
                        { action: 'Daily Login', coins: '+10', emoji: '📅' },
                        { action: 'Complete Lesson', coins: '+25', emoji: '📚' },
                        { action: 'Pass Quiz (80%+)', coins: '+50', emoji: '✅' },
                        { action: 'Mock Exam', coins: '+100', emoji: '🏆' },
                    ].map((item, i) => (
                        <div key={i} className="bg-white/5 rounded-xl p-3 text-center">
                            <span className="text-2xl">{item.emoji}</span>
                            <p className="text-xs text-gray-400 mt-1">{item.action}</p>
                            <p className="text-yellow-400 text-sm font-bold">{item.coins} 🪙</p>
                        </div>
                    ))}
                </div>
            </GlassCard>

            {/* Category Filter */}
            <div className="flex gap-2 overflow-x-auto pb-2">
                {categories.map((cat) => (
                    <button
                        key={cat}
                        onClick={() => setActiveCategory(cat)}
                        className={`px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all duration-300 ${activeCategory === cat
                                ? 'bg-purple-500/20 text-purple-400 border border-purple-500/20'
                                : 'glass text-gray-400 hover:text-white'
                            }`}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            {/* Rewards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {filtered.map((item, i) => (
                    <motion.div
                        key={item.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.05 }}
                    >
                        <GlassCard className="relative overflow-hidden group">
                            {/* Owned badge */}
                            {item.owned && (
                                <div className="absolute top-3 right-3 bg-green-500/20 text-green-400 text-xs px-2 py-1 rounded-lg flex items-center gap-1">
                                    <Check className="w-3 h-3" /> Owned
                                </div>
                            )}

                            {/* Emoji */}
                            <div className="text-4xl mb-3 group-hover:scale-110 transition-transform duration-300">{item.emoji}</div>

                            {/* Info */}
                            <h3 className="text-white font-semibold text-sm">{item.name}</h3>
                            <p className="text-gray-500 text-xs mt-1 mb-4 leading-relaxed">{item.description}</p>

                            {/* Price & Buy */}
                            <div className="flex items-center justify-between">
                                <span className="flex items-center gap-1 text-yellow-400 font-bold text-sm">
                                    <Coins className="w-4 h-4" />{item.price}
                                </span>
                                {item.owned ? (
                                    <span className="text-xs text-green-400">Equipped</span>
                                ) : purchasedId === item.id ? (
                                    <motion.span
                                        initial={{ scale: 0 }}
                                        animate={{ scale: 1 }}
                                        className="text-xs text-green-400 flex items-center gap-1"
                                    >
                                        <Check className="w-3 h-3" /> Purchased!
                                    </motion.span>
                                ) : coins < item.price ? (
                                    <span className="text-xs text-gray-500 flex items-center gap-1">
                                        <Lock className="w-3 h-3" /> Need more
                                    </span>
                                ) : (
                                    <button
                                        onClick={() => handlePurchase(item)}
                                        className="text-xs px-3 py-1.5 rounded-lg gradient-purple-blue text-white hover:opacity-90 transition-opacity"
                                    >
                                        Buy
                                    </button>
                                )}
                            </div>
                        </GlassCard>
                    </motion.div>
                ))}
            </div>
        </div>
    )
}
