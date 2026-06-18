import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { projects, featured, categories } from '../data/projects.js'
import { useI18n } from '../i18n.jsx'
import { Header, Footer, Reveal, Figure, useLenis } from '../components/common.jsx'

function Featured() {
  const { t } = useI18n()
  return (
    <section className="findex u-wrap" id="work">
      <Reveal className="sec-head">
        <span className="u-label">{t({ ro: 'Selecție', en: 'Selected' })}</span>
        <h2 className="sec-head__title u-display">{t({ ro: 'Lucrări de vârf', en: 'Featured work' })}</h2>
      </Reveal>
      <div className="fgrid">
        {featured.map((p, i) => (
          <Reveal as="article" key={p.id} className={`fcard${i === 0 ? ' fcard--hero' : ''}`} style={{ '--row-accent': p.accent }}>
            <Link className="fcard__link" to={`/lucrare/${p.slug}`}>
              <Figure className="fcard__fig" src={p.cover} alt={p.title} accent={p.accent} ratio={i === 0 ? '16 / 9' : '4 / 3'} cover />
              <div className="fcard__body">
                <h3 className="fcard__title u-display">{p.title}</h3>
                <p className="fcard__kind">{t(p.kind)} · {p.year}</p>
                {p.metrics?.length > 0 && (
                  <p className="fcard__metric">
                    {p.metrics.map((m, j) => (
                      <span key={j}><b>{m.value}</b> {t(m.label)}{j < p.metrics.length - 1 ? ' · ' : ''}</span>
                    ))}
                  </p>
                )}
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

function Catalog() {
  const { t } = useI18n()
  return (
    <section className="catalog u-wrap">
      <Reveal className="sec-head">
        <span className="u-label">{t({ ro: 'Catalog', en: 'Catalog' })}</span>
        <h2 className="sec-head__title u-display">
          {t({ ro: 'Toate lucrările', en: 'All work' })}
          <span className="catalog__count"> — {projects.length}</span>
        </h2>
      </Reveal>
      <ul className="catalog__list">
        {projects.map((p) => (
          <Reveal as="li" key={p.id} className="crow" style={{ '--row-accent': p.accent }}>
            <Link className="crow__link" to={`/lucrare/${p.slug}`}>
              <Figure className="crow__thumb" src={p.cover} alt={p.title} accent={p.accent} ratio="16 / 10" cover />
              <span className="crow__title">{p.title}</span>
              <span className="crow__client">{t(p.client)}</span>
              <span className="crow__cat">{t(categories[p.category])}</span>
              <span className="crow__year">{p.year}</span>
              <ArrowUpRight className="crow__arrow" size={17} strokeWidth={1.4} />
            </Link>
          </Reveal>
        ))}
      </ul>
    </section>
  )
}

export default function Projects() {
  useLenis()
  const { t } = useI18n()
  return (
    <>
      <Header />
      <main className="projpage">
        <header className="projpage__head u-wrap">
          <Reveal>
            <span className="u-label">{t({ ro: 'Portofoliu', en: 'Portfolio' })}</span>
            <h1 className="projpage__title u-display gloss">{t({ ro: 'Lucrări', en: 'Work' })}</h1>
            <p className="projpage__lede">
              {t({
                ro: 'Brand systems, sales pages, strategie de lansare și platforme AI — de la concept la livrare.',
                en: 'Brand systems, sales pages, launch strategy and AI platforms — from concept to delivery.',
              })}
            </p>
          </Reveal>
        </header>
        <Featured />
        <Catalog />
      </main>
      <Footer />
    </>
  )
}
