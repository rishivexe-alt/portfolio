import { education } from '../data/site'

export default function Education() {
  return (
    <section id="education" className="wrap">
      <h2>Education</h2>
      <ul className="table education">
        {education.map(({ course, place, years, score, unit }) => (
          <li key={course}>
            <div>
              <h3>{course}</h3>
              <p className="muted">{place}</p>
              <p className="muted">{years}</p>
            </div>
            <p className="grade">
              <strong>{score}</strong> {unit}
            </p>
          </li>
        ))}
      </ul>
    </section>
  )
}
