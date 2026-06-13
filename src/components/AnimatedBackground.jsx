import { useEffect, useRef } from 'react'

export default function AnimatedBackground() {
    const canvasRef = useRef(null)

    useEffect(() => {
        const canvas = canvasRef.current
        if (!canvas) return
        const ctx = canvas.getContext('2d')
        let animationId
        let particles = []
        let mouseX = 0
        let mouseY = 0

        const resize = () => {
            canvas.width = canvas.parentElement.offsetWidth
            canvas.height = canvas.parentElement.offsetHeight
        }

        const handleMouseMove = (e) => {
            const rect = canvas.getBoundingClientRect()
            mouseX = e.clientX - rect.left
            mouseY = e.clientY - rect.top
        }

        class Particle {
            constructor() {
                this.reset()
            }
            reset() {
                this.x = Math.random() * canvas.width
                this.y = Math.random() * canvas.height
                this.size = Math.random() * 2 + 0.5
                this.speedX = (Math.random() - 0.5) * 0.3
                this.speedY = (Math.random() - 0.5) * 0.3
                this.opacity = Math.random() * 0.4 + 0.1
                const colors = ['168, 85, 247', '59, 130, 246', '6, 182, 212', '139, 92, 246']
                this.color = colors[Math.floor(Math.random() * colors.length)]
            }
            update() {
                // Mouse attraction
                const dx = mouseX - this.x
                const dy = mouseY - this.y
                const dist = Math.sqrt(dx * dx + dy * dy)
                if (dist < 200 && dist > 0) {
                    this.x += dx * 0.001
                    this.y += dy * 0.001
                }
                this.x += this.speedX
                this.y += this.speedY
                if (this.x < 0 || this.x > canvas.width) this.speedX *= -1
                if (this.y < 0 || this.y > canvas.height) this.speedY *= -1
            }
            draw() {
                ctx.beginPath()
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2)
                ctx.fillStyle = `rgba(${this.color}, ${this.opacity})`
                ctx.fill()
            }
        }

        const init = () => {
            resize()
            const count = Math.min(60, Math.floor((canvas.width * canvas.height) / 20000))
            particles = Array.from({ length: count }, () => new Particle())
        }

        const connectParticles = () => {
            for (let i = 0; i < particles.length; i++) {
                for (let j = i + 1; j < particles.length; j++) {
                    const dx = particles[i].x - particles[j].x
                    const dy = particles[i].y - particles[j].y
                    const dist = Math.sqrt(dx * dx + dy * dy)
                    if (dist < 130) {
                        const opacity = 0.08 * (1 - dist / 130)
                        ctx.beginPath()
                        ctx.strokeStyle = `rgba(168, 85, 247, ${opacity})`
                        ctx.lineWidth = 0.5
                        ctx.moveTo(particles[i].x, particles[i].y)
                        ctx.lineTo(particles[j].x, particles[j].y)
                        ctx.stroke()
                    }
                }
            }
        }

        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height)
            particles.forEach(p => { p.update(); p.draw() })
            connectParticles()
            animationId = requestAnimationFrame(animate)
        }

        init()
        animate()
        window.addEventListener('resize', init)
        canvas.parentElement.addEventListener('mousemove', handleMouseMove)

        return () => {
            cancelAnimationFrame(animationId)
            window.removeEventListener('resize', init)
        }
    }, [])

    return <canvas ref={canvasRef} className="particles-canvas" />
}
