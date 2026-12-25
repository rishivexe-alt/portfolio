import { useRef, useState } from 'react'
import { ArrowDown, ArrowUp, Pause, Play } from 'lucide-react'
import { rows, tiles, type Tile } from '../data/ribbon'
import { projects } from '../data/site'
import Poster from './Poster'
import { rowTransform, useRibbon } from './useRibbon'

const goTo = (id: string) => {
  document.getElementById(id)?.scrollIntoView()
  history.replaceState(null, '', `#${id}`)
}

export default function Ribbon() {
  const stage = useRef<HTMLDivElement>(null)
  const loop = useRef<HTMLDivElement>(null)
  const ring = useRef<HTMLDivElement>(null)
  const shadow = useRef<HTMLDivElement>(null)
  const pop = useRef<HTMLDivElement>(null)

  const [paused, setPaused] = useState(false)
  const [front, setFront] = useState<Tile>(tiles[0])
  const [hovered, setHovered] = useState<string | null>(null)
  // Kept after the pointer leaves so the card can fade out with its content.
  const [card, setCard] = useState<string>('0-0')

  const { turn, wasDragged } = useRibbon(
    { stage, loop, ring, shadow, pop },
    {
      paused,
      onFront: setFront,
      onHover: (cell) => {
        setHovered(cell)
        if (cell) setCard(cell)
      },
    },
  )

  const [r, c] = card.split('-').map(Number)
  const peek = rows[r][c]

  return (
    <>
      {/* The tiles repeat what is in the sections below, so assistive tech skips them. */}
      <div className="stage" ref={stage} aria-hidden="true">
        <div className="loop" ref={loop}>
          <div className="ring" ref={ring}>
            {rows.map((cells, i) => (
              <div className="row" key={i} style={{ transform: rowTransform(i) }}>
                {cells.map(({ tile, style }, j) => (
                  <button
                    key={j}
                    type="button"
                    tabIndex={-1}
                    data-cell={`${i}-${j}`}
                    className={hovered === `${i}-${j}` ? 'tile on' : 'tile'}
                    onClick={() => !wasDragged() && goTo(tile.target)}
                  >
                    <Poster tile={tile} style={style} />
                  </button>
                ))}
              </div>
            ))}
          </div>
        </div>
        <div className="ribbon-shadow" ref={shadow} />
      </div>

      <div className="passing">
        <p className="count">
          {front.big}
          <small>of {projects.length}</small>
        </p>
        <a className="passing-name" href={`#${front.target}`}>
          {front.title}
        </a>
        <p className="passing-line">{front.desc}</p>
        <div className="controls">
          <button type="button" onClick={() => turn(-1)} aria-label="Previous project">
            <ArrowUp aria-hidden="true" />
          </button>
          <button type="button" onClick={() => turn(1)} aria-label="Next project">
            <ArrowDown aria-hidden="true" />
          </button>
          <button type="button" onClick={() => setPaused(!paused)} aria-label={paused ? 'Play ribbon' : 'Pause ribbon'}>
            {paused ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}
          </button>
        </div>
      </div>

      <div className={hovered ? 'peek show' : 'peek'} ref={pop} aria-hidden="true">
        <div className="peek-art">
          <Poster tile={peek.tile} style={peek.style} />
        </div>
        <h3>{peek.tile.title}</h3>
        <p>{peek.tile.desc}</p>
        <span>{peek.tile.cta}</span>
      </div>
    </>
  )
}
