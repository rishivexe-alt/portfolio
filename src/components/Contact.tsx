import { useState } from 'react'
import { links } from '../data/site'
import Logo from './Logo'

export default function Contact() {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(links.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      location.href = `mailto:${links.email}`
    }
  }

  return (
    <footer id="contact" className="contact">
      <div className="wrap">
        <h2>Let’s talk</h2>
        <p>
          I’m looking for embedded, RTL, firmware and robotics roles. If you have one, or just want to ask how something
          here works, write to me.
        </p>
        <a className="email" href={`mailto:${links.email}`}>
          {links.email}
        </a>
        <p className="contact-links">
          <button type="button" onClick={copy}>
            <span aria-live="polite">{copied ? 'Email copied' : 'Copy email'}</span>
          </button>
          <a href={links.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <a href={links.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
        </p>
        <div className="sign-off">
          <Logo withName />
          <span>Bengaluru, India</span>
        </div>
      </div>
    </footer>
  )
}
