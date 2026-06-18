import { useState } from 'react'
import { useI18n } from '../../i18n.jsx'
import '../../styles/platapp.css'

// Real curriculum (src/lib/data.ts of arch-harmony-engine) — 7 stages, Etapa 0–6.
const MODULES = [
  { et: 'Etapa 0', t: 'Proiectul Casei', sub: { ro: 'Diagnostică & Plan', en: 'Diagnosis & Plan' }, wk: { ro: 'Săptămâna 0', en: 'Week 0' }, st: 'done' },
  { et: 'Etapa 1', t: 'Fundația', sub: { ro: 'Claritate & Poziționare', en: 'Clarity & Positioning' }, wk: { ro: 'Săptămâna 1', en: 'Week 1' }, st: 'done' },
  { et: 'Etapa 2', t: 'Pereții Portanți', sub: { ro: 'Structură Organizațională', en: 'Org Structure' }, wk: { ro: 'Săptămâna 2', en: 'Week 2' }, st: 'done' },
  { et: 'Etapa 3', t: 'Instalațiile', sub: { ro: 'Procese Operaționale', en: 'Operational Processes' }, wk: { ro: 'Săptămânile 3–4', en: 'Weeks 3–4' }, st: 'active', pr: 40 },
  { et: 'Etapa 4', t: 'Contoarele', sub: { ro: 'Control & KPI', en: 'Control & KPIs' }, wk: { ro: 'Săptămâna 5', en: 'Week 5' }, st: 'locked' },
  { et: 'Etapa 5', t: 'Predarea Cheilor', sub: { ro: 'Delegare Reală', en: 'Real Delegation' }, wk: { ro: 'Săptămânile 6–7', en: 'Weeks 6–7' }, st: 'locked' },
  { et: 'Etapa 6', t: 'Recepția Finală', sub: { ro: 'Management & Scalare', en: 'Management & Scaling' }, wk: { ro: 'Săptămâna 8', en: 'Week 8' }, st: 'locked' },
]

// Real lessons for Etapa 3 — Instalațiile.
const LESSONS = [
  { t: { ro: 'Cum angajăm corect', en: 'How to hire correctly' }, st: 'done', tag: 'Video', dur: '16 min' },
  { t: { ro: 'Ce este un proces și cum îl documentezi?', en: 'What a process is and how to document it' }, st: 'done', tag: 'PDF', dur: '12 min' },
  { t: { ro: 'Primul tău flux vizual în Miro', en: 'Your first visual flow in Miro' }, st: 'active', tag: 'Interactiv' },
  { t: { ro: 'Exercițiu practic', en: 'Practical exercise', ex: true }, st: 'open' },
  { t: { ro: 'Livrabilul etapei', en: 'Stage deliverable', deliverable: true }, st: 'open' },
]

const DELIVERABLE = { ro: 'Mapa de Operare: minimum 2 procese cheie documentate complet + 1 instrucțiune testată de altcineva.', en: 'The Operating Map: at least 2 key processes fully documented + 1 instruction tested by someone else.' }

function Logo({ onClick }) {
  return (
    <button className="aa-logo aa-logo--btn" onClick={onClick}>
      <span className="aa-logo__box">AA</span>
      <span className="aa-logo__txt">ARHITECTURA<br />AFACERII</span>
    </button>
  )
}

export default function Arhitectura() {
  const { t, lang } = useI18n()
  const [screen, setScreen] = useState('login')
  const L = (o) => (lang === 'en' ? o.en : o.ro)

  const Shell = ({ crumb, children }) => (
    <div className="aa-shell">
      <aside className="aa-sidebar">
        <Logo onClick={() => setScreen('dashboard')} />
        <nav className="aa-nav">
          <span className="aa-nav__i">▤ {t({ ro: 'Documente', en: 'Documents' })}</span>
          <span className="aa-nav__i">❖ {t({ ro: 'Biblioteca', en: 'Library' })} <em>Bonus</em></span>
        </nav>
        <p className="aa-side-lbl">Curriculum</p>
        <div className="aa-modlist">
          {MODULES.map((m, i) => (
            <button key={i} className={`aa-modrow is-${m.st}`} disabled={m.st === 'locked'} onClick={() => m.st !== 'locked' && setScreen('module')}>
              <span className="aa-modrow__ic">{m.st === 'done' ? '✓' : m.st === 'locked' ? '🔒' : i}</span>
              <span className="aa-modrow__t">{m.t}</span>
            </button>
          ))}
        </div>
        <div className="aa-side-foot">
          <span className="aa-ava">DB</span>
          <span className="aa-side-foot__n">Dumitru Babară<em>dumitru@exemplu.ro</em></span>
        </div>
        <div className="aa-tarif">◆ {t({ ro: 'Tarif Arhitect', en: 'Architect tier' })}</div>
      </aside>
      <div className="aa-content">
        <header className="aa-header">
          <span className="aa-crumb">{crumb}</span>
          <div className="aa-hright"><span className="aa-kbd">⌘K</span><span className="aa-theme">☾</span><button className="aa-logout" onClick={() => setScreen('login')} title="logout">⎋</button></div>
        </header>
        <main className="aa-main">{children}</main>
      </div>
    </div>
  )

  return (
    <div className="platapp platapp--arch">
      {screen === 'login' && (
        <div className="aa-login">
          <div className="aa-login__brand">
            <div className="aa-logo"><span className="aa-logo__box">AA</span><span className="aa-logo__txt">ARHITECTURA<br />AFACERII</span></div>
            <div>
              <h2 className="aa-login__head">{t({ ro: 'Construiește afacerea care funcționează fără tine.', en: 'Build the business that runs without you.' })}</h2>
              <p className="aa-login__tag">{t({ ro: 'Practicum de sistematizare · 8 săptămâni · 6 etape · Victor Morar', en: 'Systematization practicum · 8 weeks · 6 stages · Victor Morar' })}</p>
            </div>
            <div className="aa-login__stats">
              <span><b>6</b> {t({ ro: 'Etape', en: 'Stages' })}</span>
              <span><b>8</b> {t({ ro: 'Săptămâni', en: 'Weeks' })}</span>
              <span><b>100%</b> {t({ ro: 'Livrabile reale', en: 'Real deliverables' })}</span>
            </div>
          </div>
          <div className="aa-login__form">
            <h3>{t({ ro: 'Intră în cont', en: 'Sign in' })}</h3>
            <p className="aa-sub">{t({ ro: 'Acces restricționat — doar pentru participanți.', en: 'Restricted access — participants only.' })}</p>
            <label className="aa-field"><span>Email</span><input defaultValue="email@exemplu.ro" /></label>
            <label className="aa-field"><span>{t({ ro: 'Parolă', en: 'Password' })}</span><input type="password" defaultValue="••••••••" /></label>
            <div className="aa-formrow"><label className="aa-check"><input type="checkbox" defaultChecked /> {t({ ro: 'Ține-mă minte (12h)', en: 'Remember me (12h)' })}</label><span className="aa-link">{t({ ro: 'Ai uitat parola?', en: 'Forgot password?' })}</span></div>
            <button className="aa-btn aa-btn--gold" onClick={() => setScreen('dashboard')}>{t({ ro: 'Intră în cont', en: 'Sign in' })}</button>
            <div className="aa-infobox"><b>{t({ ro: 'Ai primit invitație la platformă?', en: 'Got an invite to the platform?' })}</b><span>{t({ ro: 'Invitația îți permite să creezi un cont, nu să te loghezi direct.', en: 'The invite lets you create an account, not log in directly.' })}</span></div>
            <p className="aa-hint">{t({ ro: '↳ Demo — introdu orice sau apasă direct „Intră în cont".', en: '↳ Demo — type anything, or just click "Sign in".' })}</p>
          </div>
        </div>
      )}

      {screen === 'dashboard' && (
        <Shell crumb="Dashboard">
          <h2 className="aa-h1 aa-serif">{t({ ro: 'Bun venit, Dumitru.', en: 'Welcome, Dumitru.' })}</h2>
          <div className="aa-hero">
            <div className="aa-ring"><svg viewBox="0 0 36 36"><circle className="aa-ring__bg" cx="18" cy="18" r="15.9" /><circle className="aa-ring__fg" cx="18" cy="18" r="15.9" strokeDasharray="40 100" /></svg><span>40%</span></div>
            <div className="aa-hero__txt">
              <span className="aa-hero__badge">Etapa 3 · {t({ ro: 'Activ', en: 'Active' })} · {t({ ro: 'Săptămânile 3–4', en: 'Weeks 3–4' })}</span>
              <p className="aa-hero__lbl">{t({ ro: 'Lecție curentă', en: 'Current lesson' })}</p>
              <h3>{t({ ro: 'Primul tău flux vizual în Miro', en: 'Your first visual flow in Miro' })}</h3>
              <button className="aa-btn aa-btn--gold aa-btn--sm" onClick={() => setScreen('module')}>{t({ ro: 'Continuă lecția', en: 'Continue lesson' })} →</button>
            </div>
          </div>
          <div className="aa-stats">
            <div className="aa-stat"><b>19/45</b><span>{t({ ro: 'Lecții finalizate', en: 'Lessons done' })}</span><em>+3 {t({ ro: 'completate', en: 'completed' })}</em></div>
            <div className="aa-stat"><b>3/7</b><span>{t({ ro: 'Module finalizate', en: 'Modules done' })}</span><em>{t({ ro: 'Progres bun!', en: 'Good progress!' })}</em></div>
            <div className="aa-stat"><b>42%</b><span>{t({ ro: 'Progres global', en: 'Overall progress' })}</span><em>{t({ ro: 'În ritm bun', en: 'Good pace' })}</em></div>
            <div className="aa-stat"><b>5</b><span>{t({ ro: 'Lecții în Instalațiile', en: 'Lessons in Systems' })}</span><em>{t({ ro: 'Modul curent', en: 'Current module' })}</em></div>
          </div>
          <div className="aa-cols">
            <div>
              <p className="aa-side-lbl aa-mt">{t({ ro: 'Progres per modul', en: 'Progress by module' })}</p>
              <div className="aa-progrows">
                {MODULES.map((m, i) => (
                  <div key={i} className={`aa-progrow is-${m.st}`}>
                    <span className="aa-progrow__t"><em>{m.et}</em>{m.t}{m.st === 'active' && <b className="aa-pill">{t({ ro: 'Activ', en: 'Active' })}</b>}</span>
                    <span className="aa-bar"><span style={{ width: m.st === 'done' ? '100%' : m.st === 'active' ? m.pr + '%' : '0%' }} /></span>
                    <span className="aa-progrow__ic">{m.st === 'done' ? '✓' : m.st === 'locked' ? '🔒' : m.pr + '%'}</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <p className="aa-side-lbl aa-mt">{t({ ro: 'Urmează', en: 'Up next' })}</p>
              <div className="aa-next">
                <span className="aa-next__ic">✈</span>
                <div><b>{t({ ro: 'Grup Telegram', en: 'Telegram group' })}</b><span>{t({ ro: 'Comunitatea programului', en: 'The program community' })}</span></div>
              </div>
            </div>
          </div>
        </Shell>
      )}

      {screen === 'module' && (
        <Shell crumb={<><span className="aa-crumb__bc" onClick={() => setScreen('dashboard')}>Dashboard</span> / Etapa 3</>}>
          <span className="aa-eyebrow">Etapa 3 · {t({ ro: 'Săptămânile 3–4 · 40% completat', en: 'Weeks 3–4 · 40% completed' })}</span>
          <h2 className="aa-h1 aa-serif">{t({ ro: 'Instalațiile', en: 'The Systems' })}</h2>
          <p className="aa-modsub">{t({ ro: 'Procese Operaționale — procesele care fac afacerea să meargă singură: cartografiate, scrise, testate de altcineva.', en: 'Operational Processes — the processes that make the business run on its own: mapped, written, tested by someone else.' })}</p>
          <p className="aa-side-lbl aa-mt">{t({ ro: 'Conținut modul', en: 'Module content' })}</p>
          <ol className="aa-timeline">
            {LESSONS.map((l, i) => {
              const gold = l.t.ex || l.t.deliverable
              return (
                <li key={i} className={`aa-tl is-${l.st}${gold ? ' is-gold' : ''}`}>
                  <span className="aa-tl__node">{l.st === 'done' ? '✓' : l.st === 'locked' ? '🔒' : '●'}</span>
                  <div className="aa-tl__body">
                    <span className="aa-tl__t">{l.t.ex ? '✦ ' : l.t.deliverable ? '★ ' : `${t({ ro: 'Lecția', en: 'Lesson' })} ${i + 1} · `}{L(l.t)}</span>
                    <span className="aa-tl__meta">
                      {l.dur && <em>{l.dur}</em>}
                      {l.tag && <em className="aa-tag">{l.tag}</em>}
                    </span>
                  </div>
                </li>
              )
            })}
          </ol>
          <div className="aa-deliver">
            <span className="aa-eyebrow">★ {t({ ro: 'Livrabilul etapei', en: 'Stage deliverable' })}</span>
            <p>{L(DELIVERABLE)}</p>
          </div>
        </Shell>
      )}
    </div>
  )
}
