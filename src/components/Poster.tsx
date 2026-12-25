import { chips, type PosterStyle, type Tile } from '../data/ribbon'

const COLOURS = ['var(--maroon)', '#ff6a1f', '#2d5bff', '#2f8f4e', '#ff8fc8', '#3fd13f']
const PASTELS = ['#ffd1e8', '#d9f2d0', '#cfe0ff', '#fff0a8']

/** The artwork on a single ribbon tile. */
export default function Poster({ tile, style }: { tile: Tile; style: PosterStyle }) {
  const { short, label, title, n } = tile
  const colour = COLOURS[(n + 1) % COLOURS.length]

  switch (style) {
    case 'st':
      return (
        <span className="po po-stack">
          {[0, 1, 2, 3].map((i) => (
            <b key={i} style={{ transform: `translateX(${i * 6}%)` }}>
              {short}
            </b>
          ))}
          <u style={{ background: colour }} />
        </span>
      )
    case 'fl':
      return (
        <span className="po po-foil">
          <small>{label}</small>
          <b>{short}</b>
        </span>
      )
    case 'sk':
      return (
        <span className="po po-label">
          <span>{title}</span>
        </span>
      )
    case 'ev':
      return (
        <span className="po po-repeat" style={{ background: colour }}>
          <small>{label}</small>
          {[0, 1, 2, 3].map((i) => (
            <b key={i}>{short}</b>
          ))}
        </span>
      )
    case 'br':
      return (
        <span className="po po-band">
          <span style={{ background: colour }}>
            <b>{short}</b>
          </span>
          <small>{label}</small>
          <em>{title}</em>
        </span>
      )
    case 'ph':
      return (
        <span className="po po-photo" style={{ backgroundImage: `url(${tile.image})` }}>
          <span>{title}</span>
        </span>
      )
    case 'se':
      return (
        <span className="po po-serif" style={{ background: PASTELS[n % 4] }}>
          <small>{label}</small>
          <em>{title}</em>
        </span>
      )
    case 'bn':
      return (
        <span className="po po-number" style={{ background: n % 2 ? '#2d5bff' : 'var(--maroon)' }}>
          <b className={tile.big.length > 2 ? 'long' : undefined}>{tile.big}</b>
          <small>{label}</small>
        </span>
      )
    case 'tk':
      return (
        <span className="po po-ticket">
          <b>{short}</b>
          <small>No. 00{n}</small>
        </span>
      )
    case 'tg':
      return (
        <span className="po po-chips">
          {chips.map((c) => (
            <i key={c}>{c}</i>
          ))}
        </span>
      )
  }
}
