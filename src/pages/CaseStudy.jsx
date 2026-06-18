import { useParams, Link, Navigate } from 'react-router-dom'
import { bySlug, projects } from '../data/projects.js'
import { chapters } from '../data/chapters.js'
import { useI18n } from '../i18n.jsx'
import { Header, Footer, Reveal, Figure, useLenis } from '../components/common.jsx'
import ScenaMea from '../components/platforms/ScenaMea.jsx'
import Arhitectura from '../components/platforms/Arhitectura.jsx'

function SlideGrid({ slides, p, offset = 0 }) {
  return (
    <div className="cs__grid">
      {slides.map((src, i) => (
        <div key={src} className="cs__slide">
          <Figure src={src} alt={`${p.title} — ${offset + i + 1}`} accent={p.accent} ratio="16 / 9" cover />
        </div>
      ))}
    </div>
  )
}

function SlidesGallery({ p, t }) {
  const chaps = chapters[p.slug]
  const deck = p.deckTotal && (
    <p className="cs__deckcount" style={{ '--row-accent': p.accent }}>
      <b>{p.gallery.length}</b> {t({ ro: 'slide-uri afișate din', en: 'slides shown of' })} <b>{p.deckTotal}</b>
    </p>
  )

  if (chaps) {
    let cursor = 0
    const groups = chaps.map((ch) => {
      const g = p.gallery.slice(cursor, cursor + ch.count)
      const start = cursor
      cursor += ch.count
      return { ch, g, start }
    })
    const rest = p.gallery.slice(cursor)
    return (
      <section className="cs__gallery cs__gallery--slides">
        {deck}
        {groups.map(({ ch, g, start }, ci) => (
          <div className="cs__chapter" key={ci}>
            <div className="cs__chapter-intro" style={{ '--row-accent': p.accent }}>
              <span className="cs__chapter-n">{String(ci + 1).padStart(2, '0')}</span>
              <h3 className="cs__chapter-title u-display">{t(ch.title)}</h3>
              <p className="cs__chapter-text">{t(ch.text)}</p>
            </div>
            <SlideGrid slides={g} p={p} offset={start} />
          </div>
        ))}
        {rest.length > 0 && <SlideGrid slides={rest} p={p} offset={cursor} />}
      </section>
    )
  }

  return (
    <section className="cs__gallery cs__gallery--slides">
      {deck}
      <SlideGrid slides={p.gallery} p={p} />
    </section>
  )
}

function LandingScroll({ p, t }) {
  const src = p.gallery[0]
  return (
    <section className="cs__gallery cs__gallery--landing">
      {src ? (
        <>
          <p className="cs__landing-cap">
            {t({
              ro: 'Pagina completă, așa cum a fost livrată — derulează pentru a o vedea în întregime.',
              en: 'The full page, as delivered — scroll to see it in its entirety.',
            })}
          </p>
          <div className="browserframe browserframe--page" style={{ '--accent': p.accent }}>
            <div className="browserframe__bar">
              <span /><span /><span />
              <em className="browserframe__url">{p.slug}</em>
            </div>
            <div className="browserframe__page">
              <Figure src={src} alt={`${p.title} — ${t({ ro: 'pagină completă', en: 'full page' })}`} accent={p.accent} />
            </div>
          </div>
        </>
      ) : (
        <div className="cs__noshots" style={{ '--row-accent': p.accent }}>
          {t({
            ro: 'Pagina completă urmează — o exportăm din Figma și apare aici, scrolabilă integral.',
            en: 'The full page is coming — we export it from Figma and it shows here, fully scrollable.',
          })}
        </div>
      )}
    </section>
  )
}

function PlatformDemo({ p, t }) {
  return (
    <section className="cs__gallery cs__gallery--platform">
      {p.demo === 'scena' ? (
        <>
          <p className="cs__landing-cap">
            {t({
              ro: 'Demo interactiv — apasă „Intră în platformă" și navighează (autentificare simplificată: introdu orice).',
              en: 'Interactive demo — click "Enter the platform" and navigate (simplified login: type anything).',
            })}
          </p>
          <ScenaMea />
        </>
      ) : p.demo === 'arch' ? (
        <>
          <p className="cs__landing-cap">
            {t({
              ro: 'Demo interactiv — apasă „Intră în cont" și navighează platforma (autentificare simplificată: introdu orice).',
              en: 'Interactive demo — click "Sign in" and navigate the platform (simplified login: type anything).',
            })}
          </p>
          <Arhitectura />
        </>
      ) : p.liveUrl ? (
        <div className="browserframe browserframe--live" style={{ '--accent': p.accent }}>
          <div className="browserframe__bar">
            <span /><span /><span />
            <em className="browserframe__url">{p.liveUrl.replace(/^https?:\/\//, '')}</em>
            <a className="browserframe__open" href={p.liveUrl} target="_blank" rel="noreferrer">
              {t({ ro: 'Deschide ↗', en: 'Open ↗' })}
            </a>
          </div>
          <iframe
            className="browserframe__iframe"
            src={p.liveUrl}
            title={`${p.title} — live`}
            loading="lazy"
          />
          <p className="browserframe__hint">
            {t({ ro: '↑ Aplicație live — derulează și apasă în interior.', en: '↑ Live app — scroll and click inside.' })}
          </p>
        </div>
      ) : (
        <div className="cs__noshots" style={{ '--row-accent': p.accent }}>
          {t({
            ro: 'Demo interactiv în pregătire — îl conectăm la aplicația live.',
            en: 'Interactive demo coming — we will connect it to the live app.',
          })}
        </div>
      )}
    </section>
  )
}

export default function CaseStudy() {
  useLenis()
  const { slug } = useParams()
  const { t } = useI18n()
  const p = bySlug(slug)
  if (!p) return <Navigate to="/" replace />

  const idx = projects.findIndex((x) => x.id === p.id)
  const next = projects[(idx + 1) % projects.length]
  const display = p.category === 'platform' ? 'platform' : p.category === 'landing' ? 'landing' : 'slides'

  return (
    <>
      <Header />
      <main className="cs">
        <div className="u-wrap">
          <Link className="cs__back" to="/#work">← {t({ ro: 'Toate lucrările', en: 'All work' })}</Link>

          <Reveal className="cs__head">
            <span className="u-label" style={{ color: p.accent }}>{t(p.kind)}</span>
            <h1 className="cs__title u-display">{p.title}</h1>
            <p className="cs__client">{t(p.client)} · {p.year}</p>
            <p className="cs__blurb">{t(p.blurb)}</p>
          </Reveal>

          {p.metrics?.length > 0 && (
            <Reveal className="cs__metrics" style={{ '--row-accent': p.accent }}>
              {p.metrics.map((m, i) => (
                <div className="cs__metric" key={i}>
                  <span className="cs__metric-val">{m.value}</span>
                  <span className="cs__metric-lab">{t(m.label)}</span>
                </div>
              ))}
            </Reveal>
          )}

          <Reveal className="cs__story">
            <p>{t(p.story)}</p>
            {p.tags?.length > 0 && (
              <ul className="cs__tags">
                {p.tags.map((tg) => <li key={tg} style={{ '--row-accent': p.accent }}>{tg}</li>)}
              </ul>
            )}
            <p className="cs__editnote">
              {t({
                ro: '↳ Aici poți adăuga oricât text vrei despre proiect — proces, rol, rezultate.',
                en: '↳ You can add as much text as you want about this project — process, role, results.',
              })}
            </p>
          </Reveal>
        </div>

        {display === 'slides' && <SlidesGallery p={p} t={t} />}
        {display === 'landing' && <LandingScroll p={p} t={t} />}
        {display === 'platform' && <PlatformDemo p={p} t={t} />}

        <div className="u-wrap">
          <Link className="cs__next" to={`/lucrare/${next.slug}`} style={{ '--row-accent': next.accent }}>
            <span className="u-label">{t({ ro: 'Următorul proiect', en: 'Next project' })}</span>
            <span className="cs__next-title u-display">{next.title} <span aria-hidden>→</span></span>
          </Link>
        </div>
      </main>
      <Footer />
    </>
  )
}
