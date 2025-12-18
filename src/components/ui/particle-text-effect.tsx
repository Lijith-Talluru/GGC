"use client"

import { useEffect, useRef } from "react"

interface Vector2D {
  x: number
  y: number
}

class Particle {
  pos: Vector2D = { x: 0, y: 0 }
  vel: Vector2D = { x: 0, y: 0 }
  acc: Vector2D = { x: 0, y: 0 }
  target: Vector2D = { x: 0, y: 0 }

  closeEnoughTarget = 100
  maxSpeed = 1.0
  maxForce = 0.1
  particleSize = 10
  isKilled = false

  startColor = { r: 0, g: 0, b: 0 }
  targetColor = { r: 0, g: 0, b: 0 }
  colorWeight = 0
  colorBlendRate = 0.01

  move() {
    // Check if particle is close enough to its target to slow down
    let proximityMult = 1
    const distance = Math.sqrt(Math.pow(this.pos.x - this.target.x, 2) + Math.pow(this.pos.y - this.target.y, 2))

    if (distance < this.closeEnoughTarget) {
      proximityMult = distance / this.closeEnoughTarget
    }

    // Add force towards target
    const towardsTarget = {
      x: this.target.x - this.pos.x,
      y: this.target.y - this.pos.y,
    }

    const magnitude = Math.sqrt(towardsTarget.x * towardsTarget.x + towardsTarget.y * towardsTarget.y)
    if (magnitude > 0) {
      ; (towardsTarget as any).x = (towardsTarget.x / magnitude) * this.maxSpeed * proximityMult
        ; (towardsTarget as any).y = (towardsTarget.y / magnitude) * this.maxSpeed * proximityMult
    }

    const steer = {
      x: towardsTarget.x - this.vel.x,
      y: towardsTarget.y - this.vel.y,
    }

    const steerMagnitude = Math.sqrt(steer.x * steer.x + steer.y * steer.y)
    if (steerMagnitude > 0) {
      steer.x = (steer.x / steerMagnitude) * this.maxForce
      steer.y = (steer.y / steerMagnitude) * this.maxForce
    }

    this.acc.x += steer.x
    this.acc.y += steer.y

    // Move particle
    this.vel.x += this.acc.x
    this.vel.y += this.acc.y
    this.pos.x += this.vel.x
    this.pos.y += this.vel.y
    this.acc.x = 0
    this.acc.y = 0
  }

  draw(ctx: CanvasRenderingContext2D, drawAsPoints: boolean) {
    // Blend towards target color
    if (this.colorWeight < 1.0) {
      this.colorWeight = Math.min(this.colorWeight + this.colorBlendRate, 1.0)
    }

    // Calculate current color
    const currentColor = {
      r: Math.round(this.startColor.r + (this.targetColor.r - this.startColor.r) * this.colorWeight),
      g: Math.round(this.startColor.g + (this.targetColor.g - this.startColor.g) * this.colorWeight),
      b: Math.round(this.startColor.b + (this.targetColor.b - this.startColor.b) * this.colorWeight),
    }

    if (drawAsPoints) {
      ctx.fillStyle = `rgb(${currentColor.r}, ${currentColor.g}, ${currentColor.b})`
      ctx.fillRect(this.pos.x, this.pos.y, 2, 2)
    } else {
      ctx.fillStyle = `rgb(${currentColor.r}, ${currentColor.g}, ${currentColor.b})`
      ctx.beginPath()
      ctx.arc(this.pos.x, this.pos.y, this.particleSize / 2, 0, Math.PI * 2)
      ctx.fill()
    }
  }

  kill(width: number, height: number) {
    if (!this.isKilled) {
      // Set target outside the scene
      const randomPos = this.generateRandomPos(width / 2, height / 2, (width + height) / 2)
      this.target.x = randomPos.x
      this.target.y = randomPos.y

      // Begin blending color to black
      this.startColor = {
        r: this.startColor.r + (this.targetColor.r - this.startColor.r) * this.colorWeight,
        g: this.startColor.g + (this.targetColor.g - this.startColor.g) * this.colorWeight,
        b: this.startColor.b + (this.targetColor.b - this.startColor.b) * this.colorWeight,
      }
      this.targetColor = { r: 0, g: 0, b: 0 }
      this.colorWeight = 0

      this.isKilled = true
    }
  }

  private generateRandomPos(x: number, y: number, mag: number): Vector2D {
    const randomX = Math.random() * 1000
    const randomY = Math.random() * 500

    const direction = {
      x: randomX - x,
      y: randomY - y,
    }

    const magnitude = Math.sqrt(direction.x * direction.x + direction.y * direction.y)
    if (magnitude > 0) {
      direction.x = (direction.x / magnitude) * mag
      direction.y = (direction.y / magnitude) * mag
    }

    return {
      x: x + direction.x,
      y: y + direction.y,
    }
  }
}

interface ParticleTextEffectProps {
  words?: string[]
  fullScreen?: boolean
  onProgress?: (percent: number) => void
  onComplete?: () => void
  themedWelcome?: boolean
}

const DEFAULT_WORDS = ["HELLO", "21st.dev", "ParticleTextEffect", "BY", "KAINXU"]

export function ParticleTextEffect({ words = DEFAULT_WORDS, fullScreen = false, onProgress, onComplete, themedWelcome = false }: ParticleTextEffectProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const animationRef = useRef<number | null>(null)
  const particlesRef = useRef<Particle[]>([])
  const frameCountRef = useRef(0)
  const wordIndexRef = useRef(0)
  const mouseRef = useRef({ x: 0, y: 0, isPressed: false, isRightClick: false })

  const pixelSteps = 6
  const drawAsPoints = true
  const dprRef = useRef<number>(Math.max(window.devicePixelRatio || 1, 1))
  const hasCompletedRef = useRef(false)
  const cssWidthRef = useRef<number>(0)
  const cssHeightRef = useRef<number>(0)
  const stableConvergenceFramesRef = useRef(0)

  const generateRandomPos = (x: number, y: number, mag: number): Vector2D => {
    const randomX = Math.random() * 1000
    const randomY = Math.random() * 500

    const direction = {
      x: randomX - x,
      y: randomY - y,
    }

    const magnitude = Math.sqrt(direction.x * direction.x + direction.y * direction.y)
    if (magnitude > 0) {
      direction.x = (direction.x / magnitude) * mag
      direction.y = (direction.y / magnitude) * mag
    }

    return {
      x: x + direction.x,
      y: y + direction.y,
    }
  }

  const nextWord = (word: string, canvas: HTMLCanvasElement) => {
    // const ctx = canvas.getContext("2d")!

    // Create off-screen canvas for text rendering
    const offscreenCanvas = document.createElement("canvas")
    offscreenCanvas.width = canvas.width
    offscreenCanvas.height = canvas.height
    const offscreenCtx = offscreenCanvas.getContext("2d")!

    // Draw text (optionally themed welcome phrase with brand colors)
    offscreenCtx.textAlign = "left"
    offscreenCtx.textBaseline = "middle"

    if (themedWelcome) {
      const segments = [
        { text: "WELCOME TO ", color: "#ffffff" },
        { text: "GOOGLE", color: "#4285F4" },
        { text: " GENESIS", color: "#EA4335" },
        { text: " CLUB", color: "#34A853" },
      ]

      // Pick a font size that fits within 90% of width
      let fontSize = Math.floor(Math.min(offscreenCanvas.width, offscreenCanvas.height) * 0.12)
      const maxWidth = offscreenCanvas.width * 0.9
      const fontFamily = "Arial, Helvetica, sans-serif"
      const measureTotalWidth = (size: number) => {
        offscreenCtx.font = `bold ${size}px ${fontFamily}`
        return segments.reduce((w, s) => w + offscreenCtx.measureText(s.text).width, 0)
      }
      while (fontSize > 12 && measureTotalWidth(fontSize) > maxWidth) {
        fontSize -= 2
      }
      offscreenCtx.font = `bold ${fontSize}px ${fontFamily}`
      const totalWidth = segments.reduce((w, s) => w + offscreenCtx.measureText(s.text).width, 0)
      let x = (offscreenCanvas.width - totalWidth) / 2
      const y = offscreenCanvas.height / 2
      for (const seg of segments) {
        offscreenCtx.fillStyle = seg.color
        offscreenCtx.fillText(seg.text, x, y)
        x += offscreenCtx.measureText(seg.text).width
      }
    } else {
      offscreenCtx.fillStyle = "white"
      offscreenCtx.font = "bold 100px Arial"
      offscreenCtx.textAlign = "center"
      offscreenCtx.textBaseline = "middle"
      offscreenCtx.fillText(word, canvas.width / 2, canvas.height / 2)
    }

    const imageData = offscreenCtx.getImageData(0, 0, canvas.width, canvas.height)
    const pixels = imageData.data

    const particles = particlesRef.current
    let particleIndex = 0

    // Collect coordinates
    const coordsIndexes: number[] = []
    for (let i = 0; i < pixels.length; i += pixelSteps * 4) {
      coordsIndexes.push(i)
    }

    // Shuffle coordinates for fluid motion
    for (let i = coordsIndexes.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
        ;[coordsIndexes[i], coordsIndexes[j]] = [coordsIndexes[j], coordsIndexes[i]]
    }

    for (const coordIndex of coordsIndexes) {
      const pixelIndex = coordIndex
      const alpha = pixels[pixelIndex + 3]

      if (alpha > 0) {
        const xDevice = (pixelIndex / 4) % canvas.width
        const yDevice = Math.floor(pixelIndex / 4 / canvas.width)
        const x = xDevice / dprRef.current
        const y = yDevice / dprRef.current

        // Read color from the offscreen pixel to carry segment colors
        const r = pixels[pixelIndex + 0]
        const g = pixels[pixelIndex + 1]
        const b = pixels[pixelIndex + 2]

        let particle: Particle

        if (particleIndex < particles.length) {
          particle = particles[particleIndex]
          particle.isKilled = false
          particleIndex++
        } else {
          particle = new Particle()

          const randomPos = generateRandomPos(
            cssWidthRef.current / 2,
            cssHeightRef.current / 2,
            (cssWidthRef.current + cssHeightRef.current) / 2
          )
          particle.pos.x = randomPos.x
          particle.pos.y = randomPos.y

          particle.maxSpeed = Math.random() * 6 + 4
          particle.maxForce = particle.maxSpeed * 0.05
          particle.particleSize = Math.random() * 6 + 6
          particle.colorBlendRate = Math.random() * 0.0275 + 0.0025

          particles.push(particle)
        }

        // Set color transition
        particle.startColor = {
          r: particle.startColor.r + (particle.targetColor.r - particle.startColor.r) * particle.colorWeight,
          g: particle.startColor.g + (particle.targetColor.g - particle.startColor.g) * particle.colorWeight,
          b: particle.startColor.b + (particle.targetColor.b - particle.startColor.b) * particle.colorWeight,
        }
        particle.targetColor = { r, g, b }
        particle.colorWeight = 0

        particle.target.x = x
        particle.target.y = y
      }
    }

    // Kill remaining particles
    for (let i = particleIndex; i < particles.length; i++) {
      particles[i].kill(cssWidthRef.current, cssHeightRef.current)
    }
  }

  const animate = () => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")!
    const particles = particlesRef.current

    // Background with motion blur (draw in CSS pixels after DPR scaling)
    ctx.fillStyle = "rgba(0, 0, 0, 0.1)"
    ctx.fillRect(0, 0, cssWidthRef.current, cssHeightRef.current)

    // Update and draw particles
    for (let i = particles.length - 1; i >= 0; i--) {
      const particle = particles[i]
      particle.move()
      particle.draw(ctx, drawAsPoints)

      // Remove dead particles that are out of bounds
      if (particle.isKilled) {
        if (
          particle.pos.x < 0 ||
          particle.pos.x > cssWidthRef.current ||
          particle.pos.y < 0 ||
          particle.pos.y > cssHeightRef.current
        ) {
          particles.splice(i, 1)
        }
      }
    }

    // Handle mouse interaction
    if (mouseRef.current.isPressed && mouseRef.current.isRightClick) {
      particles.forEach((particle) => {
        const distance = Math.sqrt(
          Math.pow(particle.pos.x - mouseRef.current.x, 2) + Math.pow(particle.pos.y - mouseRef.current.y, 2),
        )
        if (distance < 50) {
          particle.kill(cssWidthRef.current, cssHeightRef.current)
        }
      })
    }

    // Auto-advance words only if there are multiple words
    frameCountRef.current++
    const framesPerWord = 240
    if (words.length > 1) {
      if (frameCountRef.current % framesPerWord === 0) {
        const prevIndex = wordIndexRef.current
        wordIndexRef.current = (wordIndexRef.current + 1) % words.length
        nextWord(words[wordIndexRef.current], canvas)

        // Completion when a full cycle finishes
        if (wordIndexRef.current === 0 && prevIndex === words.length - 1 && !hasCompletedRef.current) {
          hasCompletedRef.current = true
          if (onComplete) onComplete()
        }
      }

      // Report time-based progress through the cycle
      if (!hasCompletedRef.current && onProgress) {
        const framesIntoWord = frameCountRef.current % framesPerWord
        const totalFrames = words.length * framesPerWord
        const currentFrames = wordIndexRef.current * framesPerWord + framesIntoWord
        const percent = Math.min(100, Math.floor((currentFrames / totalFrames) * 100))
        onProgress(percent)
      }
    } else {
      // For single-word welcome, compute convergence-based progress
      if (!hasCompletedRef.current) {
        let converged = 0
        let activeCount = 0
        for (let i = 0; i < particles.length; i++) {
          const p = particles[i]
          if (p.isKilled) continue
          activeCount++
          const dx = p.pos.x - p.target.x
          const dy = p.pos.y - p.target.y
          if (dx * dx + dy * dy <= 9) converged++ // within 3px
        }
        const total = activeCount || 1
        const pct = Math.min(100, Math.floor((converged / total) * 100))
        if (onProgress) onProgress(pct)
        if (pct >= 95) {
          stableConvergenceFramesRef.current += 1
          if (stableConvergenceFramesRef.current >= 45) { // ~0.75s stable
            hasCompletedRef.current = true
            if (onComplete) onComplete()
          }
        } else {
          stableConvergenceFramesRef.current = 0
        }
      }
    }

    animationRef.current = requestAnimationFrame(animate)
  }

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const resize = () => {
      if (!canvas) return
      const targetWidth = fullScreen ? window.innerWidth : 1000
      const targetHeight = fullScreen ? window.innerHeight : 500

      // CSS size (in CSS pixels)
      canvas.style.width = `${targetWidth}px`
      canvas.style.height = `${targetHeight}px`
      cssWidthRef.current = targetWidth
      cssHeightRef.current = targetHeight

      // Backing store size (in device pixels)
      const dpr = Math.max(window.devicePixelRatio || 1, 1)
      dprRef.current = dpr
      canvas.width = Math.floor(targetWidth * dpr)
      canvas.height = Math.floor(targetHeight * dpr)

      const ctx = canvas.getContext("2d")
      if (ctx) {
        // Reset and apply DPR scale so drawing uses CSS pixels
        ctx.setTransform(1, 0, 0, 1, 0, 0)
        ctx.scale(dpr, dpr)
      }
    }

    resize()

    // Initialize with first word
    nextWord(words[0], canvas)

    // Start animation
    animate()

    // Mouse event handlers
    const handleMouseDown = (e: MouseEvent) => {
      mouseRef.current.isPressed = true
      mouseRef.current.isRightClick = e.button === 2
      const rect = canvas.getBoundingClientRect()
      mouseRef.current.x = e.clientX - rect.left
      mouseRef.current.y = e.clientY - rect.top
    }

    const handleMouseUp = () => {
      mouseRef.current.isPressed = false
      mouseRef.current.isRightClick = false
    }

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect()
      mouseRef.current.x = e.clientX - rect.left
      mouseRef.current.y = e.clientY - rect.top
    }

    const handleContextMenu = (e: MouseEvent) => {
      e.preventDefault()
    }

    canvas.addEventListener("mousedown", handleMouseDown)
    canvas.addEventListener("mouseup", handleMouseUp)
    canvas.addEventListener("mousemove", handleMouseMove)
    canvas.addEventListener("contextmenu", handleContextMenu)
    window.addEventListener("resize", resize)

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
      canvas.removeEventListener("mousedown", handleMouseDown)
      canvas.removeEventListener("mouseup", handleMouseUp)
      canvas.removeEventListener("mousemove", handleMouseMove)
      canvas.removeEventListener("contextmenu", handleContextMenu)
      window.removeEventListener("resize", resize)
    }
  }, [])

  const containerStyle: React.CSSProperties = fullScreen
    ? {
      position: "fixed",
      inset: 0,
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      background: "#000",
      padding: 16,
      zIndex: 50,
    }
    : {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      background: "#000",
      padding: 16,
    }

  return (
    <div style={containerStyle}>
      <canvas
        ref={canvasRef}
        style={{
          maxWidth: "100%",
          height: fullScreen ? "auto" : "auto",
          border: "1px solid #1f2937",
          borderRadius: 12,
          boxShadow: "0 25px 50px -12px rgba(0,0,0,0.5)",
        }}
      />
      {!fullScreen && (
        <div style={{ marginTop: 16, color: "#fff", fontSize: 14, textAlign: "center", maxWidth: 480 }}>
          <p style={{ marginBottom: 8 }}>Particle Text Effect</p>
          <p style={{ color: "#9ca3af", fontSize: 12 }}>
            Right-click and hold while moving mouse to destroy particles • Words change automatically every 4 seconds
          </p>
        </div>
      )}
    </div>
  )
}

export default ParticleTextEffect
