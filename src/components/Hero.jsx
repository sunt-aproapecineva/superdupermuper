import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeftRight } from 'lucide-react'
import { useI18n } from '../i18n.jsx'
import { profile } from '../data/projects.js'
import '../styles/hero.css'

const LOOP = {
  ro: ['limite', 'așteptări', 'convenții', 'tipare'],
  en: ['limits', 'expectations', 'conventions', 'the ordinary'],
}

const MENU = [
  { n: '01', ro: 'acasă', en: 'home', to: '/' },
  { n: '02', ro: 'lucrări', en: 'work', to: '/proiecte' },
  { n: '03', ro: 'despre', en: 'about', to: '/#about' },
  { n: '04', ro: 'contact', en: 'contact', to: '/#contact' },
]

export default function Hero() {
  const { t, lang, setLang } = useI18n()
  const [menu, setMenu] = useState(false)
  const words = LOOP[lang === 'en' ? 'en' : 'ro']

  useEffect(() => {
    document.body.style.overflow = menu ? 'hidden' : ''
    const onKey = (e) => e.key === 'Escape' && setMenu(false)
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [menu])

  const socials = [
    { label: 'Li', href: profile.linkedin || '#', ext: true },
    { label: '@', href: `mailto:${profile.email}` },
  ]

  return (
    <section className="hx">
      <div className="hx__bg" aria-hidden>
        <div className="hx__blobs">
          <span className="hx__blob hx__blob--y" />
          <span className="hx__blob hx__blob--p" />
          <span className="hx__blob hx__blob--b" />
          <span className="hx__blob hx__blob--o" />
          <span className="hx__blob hx__blob--v" />
        </div>
        <div className="hx__grid" />
        <div className="hx__fade" />
        <div className="hx__noise" />
        <div className="hx__vignette" />
      </div>

      <header className="hx__nav">
        <Link to="/" className="hx__brand">
          {profile.name}
          <span className="hx__dot" />
        </Link>
        <div className="hx__navright">
          <button className="hx__langtoggle" onClick={() => setLang(lang === 'ro' ? 'en' : 'ro')} title={t({ ro: 'Switch language', en: 'Schimbă limba' })} aria-label="switch language">
            <ArrowLeftRight size={12} strokeWidth={1.6} className="hx__langtoggle-ic" />
            <span className="hx__lang" role="group" aria-label="language">
              <span data-on={lang === 'ro'}>RO</span>
              <span aria-hidden>/</span>
              <span data-on={lang === 'en'}>EN</span>
            </span>
          </button>
          <button className="hx__discover" onClick={() => setMenu(true)}>
            {t({ ro: 'descoperă', en: 'discover' })}
          </button>
        </div>
      </header>

      <div className="hx__content">
        <div className="hx__left">
          <div className="hx__socials">
            {socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="hx__social">{s.label}</a>
            ))}
          </div>
          <div className="hx__headline">
            <h1 className="hx__line hx__line--1">{t({ ro: 'Creez', en: 'Crafting' })}</h1>
            <div className="hx__line2">
              <h1 className="hx__line hx__line--dim">{t({ ro: 'dincolo de', en: 'beyond' })}</h1>
              <div className="hx__loop">
                <div className="hx__loop-inner">
                  {[...words, words[0]].map((w, i) => (
                    <h1 key={i} className="hx__line hx__loop-word gloss">{w}</h1>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
        <svg className="hx__star" viewBox="0 0 116 115" fill="none" aria-hidden>
          <path d="M58 0L61.6 42.4L104 46L61.6 49.6L58 92L54.4 49.6L12 46L54.4 42.4L58 0Z" fill="currentColor" />
        </svg>
      </div>

      <div className={`hxm ${menu ? 'hxm--open' : ''}`}>
        <button className="hxm__close" onClick={() => setMenu(false)}>
          <span>{t({ ro: 'Închide', en: 'Close menu' })}</span>
          <span className="hxm__closebar" />
        </button>
        <nav className="hxm__list">
          {MENU.map((m) => {
            const label = lang === 'en' ? m.en : m.ro
            return (
              <Link key={m.n} to={m.to} className="hxm__item" onClick={() => setMenu(false)}>
                <span className="hxm__inner">
                  <span className="hxm__num">{m.n}</span>
                  <span className="hxm__word">{label}</span>
                </span>
                <span className="hxm__sweep" aria-hidden>
                  <span className="hxm__ticker">
                    {Array.from({ length: 12 }).map((_, i) => (
                      <span key={i}>{label}</span>
                    ))}
                  </span>
                </span>
              </Link>
            )
          })}
        </nav>
      </div>
    </section>
  )
}
