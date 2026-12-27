import { useEffect, useRef } from 'react'

const clamp = n => Math.max(0, Math.min(n, 1))

function ease(progress, start, end) {
  const t = clamp((progress - start) / (end - start))
  return t * t * (3 - 2 * t)
}

export default function Character() {
  const stage = useRef(null)

  useEffect(() => {
    const el = stage.current
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    const nav = [...document.querySelectorAll('nav a')]
    const turn = el.querySelector('.turn')
    const portrait = el.querySelector('.portrait')
    const hand = el.querySelector('.hand')
    const closeup = el.querySelector('.closeup')
    let distance, stops, target, current, frame, previousTime

    function paint(time) {
      // Ease wheel steps, and stop requesting frames when the scroll settles.
      const elapsed = previousTime ? time - previousTime : 16
      current += (target - current) * (1 - Math.exp(-elapsed / 84))
      if (Math.abs(target - current) < .0003) current = target
      const pose = Math.round(ease(current, .035, .69) * 8)
      // Use a single drawing at each position, even when paused mid-turn.
      const reveal = current >= .705 ? 1 : 0
      const approach = ease(current, 0, .86)
      const reach = ease(current, .79, .965)
      const adjust = ease(current, .955, 1)

      turn.style.backgroundPosition = (pose % 3) * 50 + '% ' + Math.floor(pose / 3) * 50 + '%'
      turn.style.opacity = 1 - reveal
      closeup.style.opacity = reveal
      portrait.style.transform = `translateX(${3 - 3 * approach}%) scale(${.9 + .10 * approach})`
      hand.style.transform = `translate(${-32 * (1 - reach)}%, ${85 * (1 - reach) - 6 * adjust}%) rotate(${18 * (1 - reach) - 3 * adjust}deg)`
      previousTime = current === target ? 0 : time
      frame = current === target ? 0 : requestAnimationFrame(paint)
    }

    function update() {
      const progress = clamp(window.scrollY / distance)
      const active = stops.findLastIndex(stop => progress >= stop)
      nav.forEach((link, i) => {
        if (i === active) link.setAttribute('aria-current', 'location')
        else link.removeAttribute('aria-current')
      })
      target = motion.matches ? .77 : progress
      el.style.setProperty('--progress', target)
      if (current == null || motion.matches) current = target
      if (!frame) frame = requestAnimationFrame(paint)
    }

    function measure() {
      distance = Math.max(document.documentElement.scrollHeight - innerHeight, 1)
      const inset = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop)
      stops = nav.map(link => {
        const top = document.querySelector(link.hash).getBoundingClientRect().top + scrollY
        return Math.min(.99, (top - inset - innerHeight * .15) / distance)
      })
      update()
    }

    const observer = new ResizeObserver(measure)
    observer.observe(document.body)
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', measure)
    motion.addEventListener('change', update)
    measure()
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', measure)
      motion.removeEventListener('change', update)
    }
  }, [])

  return (
    <div ref={stage} aria-hidden="true" className="stage pointer-events-none sticky z-1 flex items-end justify-center select-none min-[901px]:col-start-2 min-[901px]:row-start-1">
      <div className="portrait relative aspect-square origin-bottom overflow-hidden">
        <div className="turn absolute inset-0 motion-reduce:hidden" />
        <div className="closeup absolute inset-0">
          <img className="size-full" src="/character.png" width="1254" height="1254" alt="" />
          <img className="hand absolute w-[44%] origin-bottom-left motion-reduce:hidden" src="/hand.webp" width="1254" height="1254" alt="" />
        </div>
      </div>
    </div>
  )
}
