import { useEffect, useRef } from 'react'

// Coordinates in character.png. Each point marks x, upper lash, lower rim.
const eyes = [
  {
    x: 521, y: 473, light: '#f5d8c0', shade: '#655249',
    rim: [[476, 484, 484], [484, 480, 485], [494, 475, 489.5], [504, 470, 491.5],
      [514, 468, 491.5], [524, 467, 490], [534, 467, 487.5], [544, 469, 484],
      [554, 472, 481.5], [560, 474, 480], [566, 478, 478]],
  },
  {
    x: 734, y: 456, light: '#b69b89', shade: '#433b38',
    rim: [[693, 465, 465], [699, 462, 468], [709, 456, 470], [719, 452, 472],
      [729, 450, 473], [739, 450, 473.5], [749, 451, 472.5], [759, 454, 470.5],
      [769, 457, 466.5], [777, 460, 460]],
  },
]

const crop = { x: 455, y: 425, width: 350, height: 84 }
const percent = value => `${value / 1254 * 100}%`

function drawEye(ctx, image, eye, dx, dy, blink) {
  const { x, y, rim } = eye
  const opening = new Path2D()
  const upperTravel = .86 * blink + .18 * dy * (1 - blink)
  const lowerTravel = -.14 * blink + .06 * dy * (1 - blink)

  // Move the painted lids in narrow strips, keeping the lash thickness constant.
  // The corners stay anchored while the upper lid does most of the closing.
  for (let i = 1; i < rim.length; i++) {
    const [start, top, bottom] = rim[i - 1]
    const [end, nextTop, nextBottom] = rim[i]
    opening.lineTo(start, top + (bottom - top) * upperTravel)
    for (let col = start; col < end; col++) {
      const t = (col + .5 - start) / (end - start)
      const a = top + t * (nextTop - top)
      const b = bottom + t * (nextBottom - bottom)
      const gap = b - a
      const lash = Math.round(a) - 6
      const shift = Math.round(gap * upperTravel)
      ctx.drawImage(image, col, lash - 16, 1, 16, col, lash - 16, 1, 16 + shift)
      ctx.drawImage(image, col, lash, 1, 8, col, lash + shift, 1, 8)
      const edge = Math.round(b) - 1
      const lift = Math.round(gap * lowerTravel)
      ctx.drawImage(image, col, edge, 1, 13, col, edge + lift, 1, 13 - lift)
    }
  }
  const [end, corner] = rim.at(-1)
  opening.lineTo(end, corner)
  // Darken the contact line between the lashes as the lids meet.
  if (blink > .8) {
    ctx.strokeStyle = `rgba(15, 8, 6, ${(blink - .8) * 5})`
    ctx.lineWidth = 2.8
    ctx.stroke(opening)
  }
  if (blink === 1) return
  for (let i = rim.length - 2; i >= 0; i--) {
    const [col, top, bottom] = rim[i]
    opening.lineTo(col, bottom + (bottom - top) * lowerTravel)
  }
  ctx.save()
  ctx.clip(opening)

  const white = ctx.createRadialGradient(x - 9, y + 22, 3, x, y + 14, 43)
  white.addColorStop(0, eye.light)
  white.addColorStop(.65, eye.shade)
  white.addColorStop(1, '#1c1616')
  ctx.fillStyle = white
  ctx.fillRect(x - 50, y - 20, 100, 50)

  // Reuse the iris texture and catchlights. The dark edge fills in the part
  // of the iris hidden under the upper lid in the original pose.
  ctx.translate(x + dx * 15, y + dy * 8)
  ctx.scale(1 - .08 * dx * dx, 1)
  ctx.beginPath()
  ctx.ellipse(0, 0, 20.8, 18, 0, 0, Math.PI * 2)
  ctx.fillStyle = '#0b0707'
  ctx.fill()
  ctx.beginPath()
  ctx.ellipse(0, 0, 19.4, 16.7, 0, 0, Math.PI * 2)
  ctx.clip()
  ctx.drawImage(image, x - 20, y - 6, 40, 23, -20, -6, 40, 23)
  ctx.restore()
}

export default function PortraitEyes() {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const image = canvas.previousElementSibling
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    ctx.setTransform(1, 0, 0, 1, -crop.x, -crop.y)
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    let pointer, frame, timer, blinkStart, lastTime
    let x = 0, y = 0
    let visible = false

    function wake() {
      if (!frame && visible && !reduced.matches) frame = requestAnimationFrame(update)
    }

    function update(now) {
      frame = null
      const box = image.getBoundingClientRect()
      const dx = pointer ? pointer.x - (box.left + box.width * .5) : 0
      const dy = pointer ? pointer.y - (box.top + box.height * .37) : 0
      const distance = Math.hypot(dx, dy, box.width * .34)
      const step = 1 - Math.exp(-Math.min(now - lastTime || 16, 32) / 50)
      lastTime = now
      x += (dx / distance - x) * step
      y += (dy / distance - y) * step

      // A quick close, a brief pause and a softer reopening.
      const elapsed = blinkStart === null ? Infinity : Math.max(0, now - blinkStart)
      let blink = 0
      if (elapsed < 245) {
        const phase = Math.min(elapsed / 85, 1, (245 - elapsed) / 135)
        blink = (1 - Math.cos(Math.PI * phase)) / 2
      } else if (blinkStart) {
        blinkStart = null
        scheduleBlink()
      }

      ctx.clearRect(crop.x, crop.y, crop.width, crop.height)
      for (const eye of eyes) drawEye(ctx, image, eye, x, y, blink)
      if (blinkStart || Math.hypot(dx / distance - x, dy / distance - y) > .002) wake()
    }

    function scheduleBlink() {
      timer = setTimeout(() => {
        blinkStart = performance.now()
        wake()
      }, 2800 + Math.random() * 4200)
    }

    function track(event) {
      if (event.pointerType === 'touch') return
      pointer = { x: event.clientX, y: event.clientY }
      wake()
    }

    function reset() {
      pointer = null
      wake()
    }

    function stop() {
      cancelAnimationFrame(frame)
      clearTimeout(timer)
      frame = blinkStart = null
      x = y = 0
      ctx.clearRect(crop.x, crop.y, crop.width, crop.height)
    }

    function sync() {
      stop()
      if (visible && !reduced.matches) {
        scheduleBlink()
        wake()
      }
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      sync()
    })
    observer.observe(canvas)
    reduced.addEventListener('change', sync)
    window.addEventListener('pointermove', track)
    document.addEventListener('pointerleave', reset)
    window.addEventListener('blur', reset)
    window.addEventListener('scroll', wake, { passive: true })
    window.addEventListener('resize', wake)
    return () => {
      stop()
      observer.disconnect()
      reduced.removeEventListener('change', sync)
      window.removeEventListener('pointermove', track)
      document.removeEventListener('pointerleave', reset)
      window.removeEventListener('blur', reset)
      window.removeEventListener('scroll', wake)
      window.removeEventListener('resize', wake)
    }
  }, [])

  return (
    <canvas ref={ref} aria-hidden="true" width={crop.width} height={crop.height}
      style={{ left: percent(crop.x), top: percent(crop.y), width: percent(crop.width) }} />
  )
}
