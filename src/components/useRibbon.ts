import { useCallback, useEffect, useRef, type RefObject } from 'react'
import { rows, type Tile } from '../data/ribbon'

const COUNT = rows.length
const STEP = 360 / COUNT
const ROW_HEIGHT = 124
/** Ring radius that leaves a small gap between rows. */
export const RADIUS = (COUNT * 130) / 2 / Math.PI
export const rowTransform = (i: number) => `rotateX(${-i * STEP}deg) translateZ(${RADIUS}px)`

const IDLE_SPEED = -7
const DRAG_RATIO = 0.32
const CLICK_SLOP = 6

const wrap = (i: number) => ((i % COUNT) + COUNT) % COUNT
const projectIn = (row: number) => rows[row].filter((c) => c.tile.isProject).pop()?.tile

interface Refs {
  stage: RefObject<HTMLDivElement>
  loop: RefObject<HTMLDivElement>
  ring: RefObject<HTMLDivElement>
  shadow: RefObject<HTMLDivElement>
  pop: RefObject<HTMLDivElement>
}

interface Options {
  paused: boolean
  onFront: (tile: Tile) => void
  onHover: (cell: string | null) => void
}

/**
 * Spins the ribbon. The angle changes every frame, so it is written straight
 * to the DOM and React only hears about the front project and hovered tile.
 */
export function useRibbon(refs: Refs, options: Options) {
  const opts = useRef(options)
  opts.current = options
  const angle = useRef(0)
  const snap = useRef<number | null>(null)
  const dragged = useRef(false)

  useEffect(() => {
    const stage = refs.stage.current
    const loop = refs.loop.current
    const ring = refs.ring.current
    const shadow = refs.shadow.current
    const pop = refs.pop.current
    if (!stage || !loop || !ring || !shadow || !pop) return

    const rowEls = [...ring.children] as HTMLElement[]
    const calm = matchMedia('(prefers-reduced-motion: reduce)')
    let velocity = calm.matches ? 0 : -160
    let frame = 0
    let last = 0
    let front = ''
    let hovered: HTMLElement | null = null
    let pointer: { x: number; y: number } | null = null
    let drag: { x: number; y: number; t: number; dist: number; id: number; touch: boolean } | null = null
    let lastScroll = scrollY

    const resize = () => {
      const w = stage.clientWidth
      const h = stage.clientHeight
      const phone = w <= 1000
      const height = 2 * RADIUS + ROW_HEIGHT
      const scale = Math.min(((phone ? 0.5 : 0.76) * h) / height, ((phone ? 0.92 : w < 1200 ? 0.36 : 0.4) * w) / 300)
      const top = phone ? 50 : 51
      loop.style.top = `${top}%`
      loop.style.transform = `scale(${scale}) rotateZ(${phone ? -6 : -10}deg) rotateY(${phone ? 20 : 32}deg)`
      shadow.style.width = `${380 * scale}px`
      shadow.style.top = `calc(${top}% + ${(height / 2) * scale + 6}px)`
    }

    const hover = (el: HTMLElement | null) => {
      if (el === hovered) return
      hovered = el
      opts.current.onHover(el?.dataset.cell ?? null)
    }

    const placePop = () => {
      if (!pointer || !hovered) return
      const { offsetWidth: w, offsetHeight: h } = pop
      let x = pointer.x + 18
      let y = pointer.y + 18
      if (x + w > innerWidth - 8) x = pointer.x - w - 18
      if (y + h > innerHeight - 8) y = Math.max(8, pointer.y - h - 18)
      pop.style.left = `${x}px`
      pop.style.top = `${y}px`
    }

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now

      if (snap.current !== null) {
        angle.current += (snap.current - angle.current) * (calm.matches ? 1 : 1 - Math.exp(-dt * 9))
        velocity = 0
        if (Math.abs(snap.current - angle.current) < 0.05) {
          angle.current = snap.current
          snap.current = null
        }
      } else if (!drag) {
        const target = calm.matches || opts.current.paused ? 0 : hovered ? -0.4 : IDLE_SPEED
        velocity += (target - velocity) * (1 - Math.exp(-dt * (Math.abs(velocity) > 30 ? 1.6 : 3)))
        angle.current += velocity * dt
      }

      ring.style.transform = `rotateX(${angle.current}deg)`
      rowEls.forEach((el, i) => {
        const c = Math.cos(((angle.current - i * STEP) * Math.PI) / 180)
        el.style.setProperty('--shade', String(c > 0 ? 0.2 * (1 - c) : 0.26))
      })

      const tile = projectIn(wrap(Math.round(angle.current / STEP)))
      if (tile && tile.id !== front) {
        front = tile.id
        opts.current.onFront(tile)
      }

      if (pointer && !drag) {
        const el = document.elementFromPoint(pointer.x, pointer.y)
        hover(el?.closest<HTMLElement>('.tile') ?? null)
        placePop()
      }
      frame = requestAnimationFrame(tick)
    }

    const start = () => {
      if (frame) return
      last = performance.now()
      frame = requestAnimationFrame(tick)
    }
    const stop = () => {
      cancelAnimationFrame(frame)
      frame = 0
      hover(null)
    }

    const down = (e: PointerEvent) => {
      if (e.button !== 0) return
      drag = { x: e.clientX, y: e.clientY, t: performance.now(), dist: 0, id: e.pointerId, touch: e.pointerType !== 'mouse' }
      dragged.current = false
      snap.current = null
    }
    const move = (e: PointerEvent) => {
      if (e.pointerType === 'mouse') pointer = { x: e.clientX, y: e.clientY }
      if (!drag || e.pointerId !== drag.id) return
      const now = performance.now()
      // On touch, vertical movement scrolls the page, so the ribbon follows sideways swipes.
      const d = drag.touch ? -(e.clientX - drag.x) : e.clientY - drag.y
      drag.dist += Math.abs(d)
      if (drag.dist > CLICK_SLOP) {
        dragged.current = true
        hover(null)
      }
      angle.current -= d * DRAG_RATIO
      velocity = Math.max(-900, Math.min(900, (-d * DRAG_RATIO) / (Math.max(8, now - drag.t) / 1000)))
      drag.x = e.clientX
      drag.y = e.clientY
      drag.t = now
    }
    const up = () => {
      if (drag && performance.now() - drag.t > 120) velocity = 0
      drag = null
    }
    const leave = () => {
      pointer = null
      hover(null)
    }
    const scroll = () => {
      const d = scrollY - lastScroll
      lastScroll = scrollY
      if (frame && !calm.matches && !opts.current.paused && snap.current === null) angle.current -= d * 0.12
    }

    const sizes = new ResizeObserver(resize)
    sizes.observe(stage)
    const seen = new IntersectionObserver(([entry]) => (entry.isIntersecting ? start() : stop()))
    seen.observe(stage)

    stage.addEventListener('pointerdown', down)
    stage.addEventListener('pointerleave', leave)
    addEventListener('pointermove', move)
    addEventListener('pointerup', up)
    addEventListener('pointercancel', up)
    addEventListener('scroll', scroll, { passive: true })

    return () => {
      stop()
      sizes.disconnect()
      seen.disconnect()
      stage.removeEventListener('pointerdown', down)
      stage.removeEventListener('pointerleave', leave)
      removeEventListener('pointermove', move)
      removeEventListener('pointerup', up)
      removeEventListener('pointercancel', up)
      removeEventListener('scroll', scroll)
    }
    // Refs never change identity, so this runs once.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  /** Turn to the next or previous row that carries a different project. */
  const turn = useCallback((direction: 1 | -1) => {
    const from = Math.round((snap.current ?? angle.current) / STEP)
    const current = projectIn(wrap(from))?.id
    let i = from + direction
    while (!projectIn(wrap(i)) || projectIn(wrap(i))?.id === current) i += direction
    snap.current = i * STEP
  }, [])

  return { turn, wasDragged: () => dragged.current }
}
