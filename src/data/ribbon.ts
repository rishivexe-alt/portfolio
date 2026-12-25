import { projects, skills } from './site'

export type PosterStyle = 'st' | 'fl' | 'sk' | 'ev' | 'br' | 'ph' | 'se' | 'bn' | 'tk' | 'tg'

export interface Tile {
  id: string
  /** Position used for poster colours, and the project number where there is one. */
  n: number
  isProject: boolean
  title: string
  short: string
  label: string
  desc: string
  cta: string
  big: string
  image?: string
  /** Section or project the tile scrolls to. */
  target: string
}

const extra = (
  id: string,
  n: number,
  title: string,
  short: string,
  label: string,
  desc: string,
  cta: string,
  big: string,
  target: string,
): Tile => ({ id, n, title, short, label, desc, cta, big, target, isProject: false })

export const tiles: Record<string, Tile> = {
  A: extra('A', 9, 'About', 'ABOUT', 'About', 'Final-year ECE student who likes knowing why things work.', 'Read more', 'ECE', 'about'),
  S: extra('S', 10, '9.48 CGPA', '9.48', 'Education', 'B.E. in Electronics & Communication, VTU Honours programme.', 'See education', '9.48', 'education'),
  R: extra('R', 11, 'Process', 'PROCESS', 'Process', 'Derive, implement, simulate, compare, then refine until it holds up.', 'See how I work', '5', 'about'),
  K: extra('K', 12, 'Skills', 'SKILLS', 'Skills', skills[0].items.slice(0, 4).concat('Embedded C', 'ESP32').join(', ') + ' and more.', 'See all skills', '20', 'skills'),
  E: extra('E', 13, 'Mistral Solutions', 'INTERN', 'Experience', 'Embedded Intern. QGroundControl, MAVLink, PX4 SITL and ROS 2.', 'See experience', '01', 'experience'),
  C: extra('C', 14, 'Let’s talk', 'HELLO', 'Contact', 'Open to embedded, RTL, firmware and robotics roles.', 'Get in touch', '@', 'contact'),
}

projects.forEach((p, i) => {
  tiles[i] = {
    id: String(i),
    n: i + 1,
    isProject: true,
    title: p.title,
    short: p.short,
    label: `Project 0${i + 1}`,
    desc: p.line,
    cta: 'See the project',
    big: `0${i + 1}`,
    image: p.image,
    target: p.id,
  }
})

export const chips = ['Verilog', 'Embedded C', 'ESP32', 'LoRa', 'STM32', 'ROS 2', 'MQTT', 'KiCad', 'Python']

/** One entry per row of the ribbon: "tile:poster", with | splitting a row in two. */
export const rows = [
  '0:st', '1:fl', '2:ph', '3:ev', 'A:se|S:bn', '4:br', '5:tk', '6:ph', '7:sk', 'K:tg', '0:ph',
  '1:st|3:ph', 'C:ev', '2:fl', 'R:se', '7:ph', '4:bn|5:st', '6:br', '3:sk', 'E:fl', '0:se|1:tk', '5:fl',
].map((row) =>
  row.split('|').map((cell) => {
    const [id, style] = cell.split(':')
    return { tile: tiles[id], style: style as PosterStyle }
  }),
)
