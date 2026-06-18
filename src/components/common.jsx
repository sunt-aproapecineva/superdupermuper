import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import Lenis from 'lenis'
import { useI18n } from '../i18n.jsx'
import { profile } from '../data/projects.js'

/* App-wide smooth scroll (skipped under reduced motion). */
export function useLenis() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const lenis = new Lenis({ duration: 1.1, smoothWheel: true })
    let id
    const raf = (t) => {
      lenis.raf(t)
      id = requestAnimationFrame(raf)
    }
    id = requestAnimationFrame(raf)
    return () => {
      cancelAnimationFrame(id)
      lenis.destroy()
    }
  }, [])
}

/* Reveal-on-scroll: IntersectionObserver + CSS. `is-in` is React state so re-renders keep it. */
export function Reveal({ as: Tag = 'div', className = '', children, ...rest }) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el || inView) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setInView(true)
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setInView(true)
          io.disconnect()
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -5% 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [inView])
  return (
    <Tag ref={ref} className={`reveal${inView ? ' is-in' : ''} ${className}`} {...rest}>
      {children}
    </Tag>
  )
}

/* Image with graceful fallback to an accent placeholder if the file isn't there. */
export function Figure({ src, alt, accent, ratio, className = '', cover = false }) {
  const [err, setErr] = useState(false)
  const style = { '--accent': accent }
  if (ratio) style.aspectRatio = ratio
  return (
    <div className={`figure ${className}`} style={style} data-ph={!src || err ? 'true' : 'false'}>
      {src && !err ? (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          className={cover ? 'figure__img figure__img--cover' : 'figure__img'}
          onError={() => setErr(true)}
        />
      ) : (
        <span className="figure__ph">{alt}</span>
      )}
    </div>
  )
}

export function Header() {
  const { lang, setLang, t } = useI18n()
  return (
    <header className="hd">
      <Link className="hd__brand" to="/">{profile.name}</Link>
      <nav className="hd__nav">
        <a href="/#work">{t({ ro: 'Lucrări', en: 'Work' })}</a>
        <a href="/#about">{t({ ro: 'Despre', en: 'About' })}</a>
        <a href="/#contact">{t({ ro: 'Contact', en: 'Contact' })}</a>
        <div className="hd__lang" role="group" aria-label="language">
          <button data-on={lang === 'ro'} onClick={() => setLang('ro')}>RO</button>
          <span aria-hidden>/</span>
          <button data-on={lang === 'en'} onClick={() => setLang('en')}>EN</button>
        </div>
      </nav>
    </header>
  )
}

export function Footer() {
  const { t } = useI18n()
  const links = [
    { k: 'Email', v: profile.email, href: `mailto:${profile.email}` },
    { k: 'LinkedIn', v: 'in/dumitru-babara', href: profile.linkedin, ext: true },
    { k: t({ ro: 'Locație', en: 'Location' }), v: t(profile.location), href: '#' },
  ]
  return (
    <footer className="ft u-wrap" id="contact">
      <Reveal>
        <span className="u-label">{t({ ro: 'Hai să lucrăm', en: "Let's work" })}</span>
        <h2 className="ft__cta u-display">
          {t({ ro: 'Spune-mi ce vrei să lansezi.', en: 'Tell me what you want to launch.' })}
        </h2>
        <ul className="ft__links">
          {links.map((l) => (
            <li key={l.k}>
              <span className="ft__k">{l.k}</span>
              <a className="ft__ph" href={l.href} {...(l.ext ? { target: '_blank', rel: 'noreferrer' } : {})}>{l.v}</a>
            </li>
          ))}
        </ul>
        <p className="ft__ps">
          {t({
            ro: 'P.S. — după cum vedeți și în CV, încă n-am apucat să-mi împachetez rețelele sociale cum trebuie. Scuzele mele 😅 dar scrieți-mi oricând, cu drag, pe email — ',
            en: "P.S. — as you can probably tell from my CV, I haven't quite gotten around to packaging up my social media yet. Apologies 😅 but feel free to reach me anytime, gladly, by email — ",
          })}
          <a href={`mailto:${profile.email}`}>{profile.email}</a>.
        </p>
        <p className="ft__sign">© 2026 {profile.name} — {t({ ro: 'construit cu intenție.', en: 'built with intent.' })}</p>
      </Reveal>
    </footer>
  )
}
