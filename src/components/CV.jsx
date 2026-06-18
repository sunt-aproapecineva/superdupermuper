import { Sparkles, PenTool, TrendingUp, Code2, Bot, Lightbulb } from 'lucide-react'
import { useI18n } from '../i18n.jsx'
import { Reveal } from './common.jsx'
import { experience, competencies, tools, languages, education, stats } from '../data/cv.js'

const ICONS = { Sparkles, PenTool, TrendingUp, Code2, Bot, Lightbulb }

export default function CV() {
  const { t, lang } = useI18n()
  return (
    <section className="cv" id="cv">
      <div className="u-wrap">
        <Reveal className="cv__stats">
          {stats.map((s, i) => (
            <div className="cv__stat" key={i} style={{ '--d': `${i * 0.08}s` }}>
              <span className="cv__stat-v gloss">{s.v}</span>
              <span className="cv__stat-l">{t(s.label)}</span>
            </div>
          ))}
        </Reveal>
      </div>

      <div className="u-wrap cv__block">
        <Reveal className="sec-head">
          <span className="u-label">{t({ ro: 'Parcurs', en: 'Journey' })}</span>
          <h2 className="sec-head__title u-display">{t({ ro: 'Experiență', en: 'Experience' })}</h2>
        </Reveal>
        <ol className="tl">
          {experience.map((e, i) => (
            <Reveal as="li" key={i} className="tl__item">
              <span className="tl__dot" aria-hidden />
              <span className="tl__period">{t(e.period)}</span>
              <div className="tl__body">
                <h3 className="tl__role">{t(e.role)}</h3>
                {e.url ? (
                  <a className="tl__org link-grad" href={e.url} target="_blank" rel="noreferrer">
                    {t(e.org)} <span className="link-grad__arr" aria-hidden>↗</span>
                  </a>
                ) : (
                  <p className="tl__org">{t(e.org)}</p>
                )}
                <p className="tl__desc">{t(e.desc)}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>

      <div className="u-wrap cv__block">
        <Reveal className="sec-head">
          <span className="u-label">{t({ ro: 'Ce pot face', en: 'What I do' })}</span>
        </Reveal>
        <div className="comp">
          {competencies.map((c, i) => {
            const Icon = ICONS[c.icon]
            return (
              <Reveal key={i} className="comp__card" style={{ '--d': `${i * 0.05}s` }}>
                {Icon && <Icon className="comp__icon" size={22} strokeWidth={1.3} />}
                <h3 className="comp__title">{lang === 'en' ? c.en : c.ro}</h3>
                <p className="comp__note">{t(c.note)}</p>
              </Reveal>
            )
          })}
        </div>
      </div>

      <div className="u-wrap cv__block cv__grid3">
        <Reveal className="cv__col">
          <span className="u-label">{t({ ro: 'Instrumente', en: 'Toolkit' })}</span>
          <ul className="cv__tags">{tools.map((x) => <li key={x}>{x}</li>)}</ul>
        </Reveal>
        <Reveal className="cv__col">
          <span className="u-label">{t({ ro: 'Limbi', en: 'Languages' })}</span>
          <ul className="cv__langs">
            {languages.map((l, i) => (
              <li key={i}>
                <span className="cv__lang-n">{t(l.lang)}</span>
                <span className="cv__lang-bar"><span style={{ transform: `scaleX(${l.v})` }} /></span>
                <span className="cv__lang-lv">{t(l.level)}</span>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal className="cv__col">
          <span className="u-label">{t({ ro: 'Formare', en: 'Education' })}</span>
          <ul className="cv__edu">
            {education.map((e, i) => (
              <li key={i}>
                <span className="cv__edu-period">{e.period}</span>
                <span className="cv__edu-title">{t(e.title)}{e.soon && <em> · {t({ ro: 'în curând', en: 'incoming' })}</em>}</span>
                {e.url ? (
                  <a className="cv__edu-org link-grad" href={e.url} target="_blank" rel="noreferrer">
                    {t(e.org)} <span className="link-grad__arr" aria-hidden>↗</span>
                  </a>
                ) : (
                  <span className="cv__edu-org">{t(e.org)}</span>
                )}
                {e.note && <span className="cv__edu-note">{t(e.note)}</span>}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
