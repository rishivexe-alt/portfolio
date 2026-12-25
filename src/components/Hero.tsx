import Ribbon from './Ribbon'

export default function Hero() {
  return (
    <section className="hero" id="top">
      <Ribbon />
      <div className="hello">
        <h1>
          Hi, I’m Rishi, an embedded engineer with a curious mind.
        </h1>
        <p>
          Final-year ECE student working across embedded firmware, RTL, IoT security and autonomous systems. Every tile
          on the ribbon is a piece of my work.
        </p>
        <p className="open">Open to embedded, RTL, firmware and robotics roles</p>
      </div>
    </section>
  )
}
