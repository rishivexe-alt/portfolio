import { about, process } from '../data/site'

export default function About() {
  return (
    <section id="about" className="about">
      <div className="wrap">
        <h2>About</h2>
        <div className="about-grid">
          <div className="about-text">
            {about.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>
          <div>
            <h3>How I work</h3>
            <ol className="process">
              {process.map(({ step, text }) => (
                <li key={step}>
                  <strong>{step}</strong>
                  {text}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}
