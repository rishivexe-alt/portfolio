import { skills } from '../data/site'

export default function Skills() {
  return (
    <section id="skills" className="wrap">
      <h2>Skills</h2>
      <ul className="table skills">
        {skills.map(({ group, items }) => (
          <li key={group}>
            <h3>{group}</h3>
            <ul>
              {items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </section>
  )
}
