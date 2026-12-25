import { projects } from '../data/site'

export default function Work() {
  return (
    <section id="work" className="wrap work">
      <h2>Work</h2>
      {projects.map((p) => (
        <article key={p.id} id={p.id} className="project">
          <div>
            <h3>{p.title}</h3>
            <p className="tools">{p.tools.join(', ')}</p>
            <p className="links">
              <a href={p.repo} target="_blank" rel="noopener noreferrer">
                Code on GitHub<span className="sr-only"> for {p.title}</span>
              </a>
              {p.demo && (
                <a href={p.demo} target="_blank" rel="noopener noreferrer">
                  Try it live
                </a>
              )}
            </p>
          </div>
          <div>
            <p className="summary">{p.summary}</p>
            {p.facts && (
              <dl>
                {p.facts.map(([name, value]) => (
                  <div key={name}>
                    <dt>{name}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
        </article>
      ))}
    </section>
  )
}
