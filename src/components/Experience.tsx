import { experience } from '../data/site'

export default function Experience() {
  return (
    <section id="experience" className="wrap">
      <h2>Experience</h2>
      <ul className="table">
        {experience.map(({ role, place, text }) => (
          <li key={role}>
            <div>
              <h3>{role}</h3>
              <p className="muted">{place}</p>
            </div>
            <p>{text}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
