import { projects, type Project } from '../data/site'

function Picture({ project }: { project: Project }) {
  return (
    <figure>
      <img
        src={project.image}
        alt={project.alt}
        width={project.size[0]}
        height={project.size[1]}
        loading="lazy"
      />
      <figcaption>{project.caption}</figcaption>
    </figure>
  )
}

function Links({ project }: { project: Project }) {
  return (
    <p className="links">
      <a href={project.repo} target="_blank" rel="noopener noreferrer">
        Code on GitHub<span className="sr-only"> for {project.title}</span>
      </a>
      {project.demo && (
        <a href={project.demo} target="_blank" rel="noopener noreferrer">
          Try it live
        </a>
      )}
    </p>
  )
}

export default function Work() {
  return (
    <section id="work" className="wrap work">
      <h2>Work</h2>

      {projects.slice(0, 4).map((p) => (
        <article key={p.id} id={p.id} className="feature">
          <Picture project={p} />
          <div>
            <h3>{p.title}</h3>
            <p>{p.summary}</p>
            {p.facts && (
              <dl>
                {p.facts.map(([k, v]) => (
                  <div key={k}>
                    <dt>{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
            )}
            <p className="tools">{p.tools.join(', ')}</p>
            <Links project={p} />
          </div>
        </article>
      ))}

      <div className="more">
        {projects.slice(4).map((p) => (
          <article key={p.id} id={p.id}>
            <Picture project={p} />
            <h3>{p.title}</h3>
            <p>{p.summary}</p>
            <p className="tools">{p.tools.join(', ')}</p>
            <Links project={p} />
          </article>
        ))}
      </div>
    </section>
  )
}
