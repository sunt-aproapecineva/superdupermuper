import { useState } from 'react'
import { useI18n } from '../../i18n.jsx'
import '../../styles/platapp.css'

const STAGES = [
  { ro: 'Spectator', en: 'Spectator', c: '#888780' },
  { ro: 'Culise', en: 'Backstage', c: '#EF9F27' },
  { ro: 'Repetiție', en: 'Rehearsal', c: '#5DCAA5' },
  { ro: 'Prezent', en: 'Present', c: '#7F77DD' },
]

const DAYS = [
  { n: 1, ro: 'Întâlnirea cu scena', en: 'Meeting the stage', st: 'done' },
  { n: 2, ro: 'Vocea autentică', en: 'The authentic voice', st: 'done' },
  { n: 3, ro: 'Corpul prezent', en: 'The present body', st: 'active' },
  { z: true, ro: 'Zoom cu Vera', en: 'Zoom with Vera', st: 'locked' },
]

const STEPS = [
  { ro: 'Nota Verei', en: "Vera's note" },
  { ro: 'Video', en: 'Video' },
  { ro: 'Reflecție', en: 'Reflection' },
  { ro: 'Exercițiu', en: 'Exercise' },
  { ro: 'Tema de acasă', en: 'Homework' },
]

function Top({ t, onLogout, tab, setTab }) {
  return (
    <header className="sm-top">
      <div className="sm-brand"><b className="sm-serif">Scena Mea</b><span>INTENSIV PREZENȚA</span></div>
      <nav className="sm-tabs">
        <button className={tab === 'home' ? 'is-on' : ''} onClick={() => setTab('home')}>Scena Mea</button>
        <button className={tab === 'profil' ? 'is-on' : ''} onClick={() => setTab('profil')}>{t({ ro: 'Profil & Badge-uri', en: 'Profile & Badges' })}</button>
      </nav>
      <div className="sm-top__r">
        <span className="sm-pp">◑ 120 PP</span>
        <button className="sm-icbtn" title="sound">♪</button>
        <button className="sm-icbtn" onClick={onLogout} title="logout">⎋</button>
      </div>
    </header>
  )
}

export default function ScenaMea() {
  const { t, lang } = useI18n()
  const [screen, setScreen] = useState('login')
  const [tab, setTab] = useState('home')
  const [step, setStep] = useState(0)
  const L = (o) => (lang === 'en' ? o.en : o.ro)
  const toHome = () => { setTab('home'); setScreen('login') }

  return (
    <div className="platapp platapp--scena">
      {screen === 'login' && (
        <div className="sm-login">
          <div className="sm-login__visual">
            <span className="sm-login__top">INTENSIV PREZENȚA · TREAPTA 1</span>
            <div className="sm-login__mid">
              <p className="sm-login__quote">{t({ ro: 'Intri ca spectator, în sală. În 3 zile + Zoom cu Vera, devii prezent. Fiecare lecție e un pas spre spotlight.', en: 'You walk in as a spectator, in the audience. In 3 days + a Zoom with Vera, you become present. Every lesson is a step toward the spotlight.' })}</p>
            </div>
            <span className="sm-login__foot">Metoda MPA · Vera Lozovanu-Guțu</span>
          </div>
          <div className="sm-login__form">
            <h3 className="sm-serif">{t({ ro: 'Bine ai revenit', en: 'Welcome back' })}</h3>
            <p className="sm-sub">{t({ ro: 'Continuă-ți drumul spre scenă.', en: 'Continue your path to the stage.' })}</p>
            <input className="sm-input" defaultValue="demo@scenamea.ro" />
            <input className="sm-input" type="password" defaultValue="demo1234" />
            <button className="sm-btn" onClick={() => setScreen('dashboard')}>{t({ ro: 'Intră în platformă', en: 'Enter the platform' })}</button>
            <p className="sm-reg">{t({ ro: 'Nu ai cont?', en: 'No account?' })} <span>{t({ ro: 'Înregistrează-te', en: 'Sign up' })}</span></p>
            <div className="sm-demo">{t({ ro: 'DEMO — introdu orice sau apasă direct „Intră în platformă".', en: 'DEMO — type anything, or just click "Enter the platform".' })}</div>
          </div>
        </div>
      )}

      {screen === 'dashboard' && (
        <div className="sm-app">
          <Top t={t} onLogout={toHome} tab={tab} setTab={setTab} />
          <main className="sm-main">
            <div className="sm-hero">
              <div className="sm-hero__l">
                <span className="sm-lbl">{t({ ro: 'ETAPA TA DE PREZENȚĂ', en: 'YOUR STAGE OF PRESENCE' })}</span>
                <p className="sm-hero__stage">{t({ ro: '👤 Ești Spectatorul. Ești în sală. Observi. Ceva începe să se miște.', en: '👤 You are the Spectator. You are in the room. You observe. Something begins to move.' })}</p>
                <p className="sm-hero__pp"><b className="sm-serif">120</b><span> / 120 PP</span></p>
                <span className="sm-lbl">{t({ ro: 'PUNCTE DE PREZENȚĂ', en: 'PRESENCE POINTS' })}</span>
                <span className="sm-bar"><span style={{ width: '100%' }} /></span>
              </div>
              <div className="sm-hero__q">
                <span className="sm-lbl sm-lbl--red">{t({ ro: 'ÎNTREBAREA ZILEI', en: 'QUESTION OF THE DAY' })}</span>
                <p className="sm-serif sm-hero__qt">{t({ ro: 'Când ai simțit ultima dată că ai ajuns cu adevărat la cineva?', en: 'When did you last feel you truly reached someone?' })}</p>
                <p className="sm-hero__qs">{t({ ro: 'Nu necesită răspuns scris. E pentru tine, înainte să începi.', en: "No written answer needed. It's for you, before you begin." })}</p>
              </div>
            </div>

            <div className="sm-track">
              <div className="sm-track__head"><span className="sm-serif">{t({ ro: 'Traseul tău spre scenă', en: 'Your path to the stage' })}</span><span className="sm-lbl">75% {t({ ro: 'PÂNĂ LA PREZENT', en: 'TO PRESENT' })}</span></div>
              <div className="sm-track__line">
                {STAGES.map((s, i) => (
                  <div key={i} className={`sm-node${i <= 2 ? ' is-on' : ''}`} style={{ '--sc': s.c }}>
                    <span className="sm-node__dot" /><span className="sm-node__lbl">{L(s)}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="sm-days-head"><span className="sm-serif">{t({ ro: 'Cele 4 zile', en: 'The 4 days' })}</span><span className="sm-lbl">{t({ ro: '3 ZILE DE CONȚINUT + ZOOM CU VERA', en: '3 CONTENT DAYS + ZOOM WITH VERA' })}</span></div>
            <div className="sm-days">
              {DAYS.map((d, i) => (
                <button key={i} className={`sm-day is-${d.st}`} disabled={d.st === 'locked'} onClick={() => { if (d.st !== 'locked') { setStep(0); setScreen('lesson') } }}>
                  <span className="sm-day__n">{d.z ? 'LIVE' : `${t({ ro: 'ZIUA', en: 'DAY' })} ${d.n}`}</span>
                  <span className="sm-day__t sm-serif">{L(d)}</span>
                  <span className="sm-day__st">{d.st === 'done' ? t({ ro: '✓ Finalizat', en: '✓ Completed' }) : d.st === 'active' ? t({ ro: '● În curs', en: '● In progress' }) : t({ ro: '🔒 Se deblochează curând', en: '🔒 Unlocks soon' })}</span>
                </button>
              ))}
            </div>
          </main>
        </div>
      )}

      {screen === 'lesson' && (
        <div className="sm-app">
          <Top t={t} onLogout={toHome} tab={tab} setTab={setTab} />
          <main className="sm-main">
            <button className="sm-back" onClick={() => setScreen('dashboard')}>← {t({ ro: 'Traseul tău', en: 'Your path' })}</button>
            <p className="sm-lbl">{t({ ro: 'ZIUA 3 · CORPUL PREZENT', en: 'DAY 3 · THE PRESENT BODY' })}</p>
            <h2 className="sm-serif sm-h2">{t({ ro: 'Cum ocupi spațiul', en: 'How you fill the space' })}</h2>
            <div className="sm-steps">
              {STEPS.map((s, i) => (
                <button key={i} className={`sm-step${i === step ? ' is-on' : ''}${i < step ? ' is-done' : ''}`} onClick={() => setStep(i)}>
                  <span className="sm-step__n">{i + 1}</span>{L(s)}
                </button>
              ))}
            </div>
            <div className="sm-stepbody">
              {step === 0 && <div className="sm-vera"><span className="sm-lbl sm-lbl--red">{t({ ro: 'NOTA VEREI', en: "VERA'S NOTE" })}</span><p className="sm-serif">{t({ ro: '„Prezența nu e despre a fi perfect pe scenă — e despre a fi întreg. Astăzi lucrăm corpul: cum stai, cum respiri, cum ocupi spațiul."', en: '"Presence isn\'t about being perfect on stage — it\'s about being whole. Today we work the body: how you stand, how you breathe, how you fill the space."' })}</p></div>}
              {step === 1 && <div className="sm-video"><span className="sm-video__play">▶</span><span>{t({ ro: 'Lecția video · 12 min', en: 'Video lesson · 12 min' })}</span></div>}
              {step === 2 && <div className="sm-reflect"><p className="sm-q">{t({ ro: 'Când te simți cel mai prezent/ă?', en: 'When do you feel most present?' })}</p><textarea className="sm-input" placeholder={t({ ro: 'Scrie reflecția ta…', en: 'Write your reflection…' })} /></div>}
              {step === 3 && <div className="sm-reflect"><p className="sm-q">{t({ ro: 'Exercițiu: stai în picioare 60 de secunde, respiră adânc, ocupă spațiul.', en: 'Exercise: stand for 60 seconds, breathe deeply, fill the space.' })}</p><button className="sm-btn sm-btn--ghost">{t({ ro: 'Pornește timerul', en: 'Start the timer' })}</button></div>}
              {step === 4 && <div className="sm-reflect"><p className="sm-q">{t({ ro: 'Tema: filmează-te 30 de secunde vorbind despre ziua ta.', en: 'Homework: film yourself for 30 seconds talking about your day.' })}</p><button className="sm-btn" onClick={() => setScreen('dashboard')}>{t({ ro: 'Trimite & câștigă 60 PP', en: 'Submit & earn 60 PP' })}</button></div>}
            </div>
            <div className="sm-stepnav">
              <button className="sm-btn sm-btn--ghost" disabled={step === 0} onClick={() => setStep((s) => Math.max(0, s - 1))}>←</button>
              <span className="sm-bar"><span style={{ width: `${((step + 1) / STEPS.length) * 100}%` }} /></span>
              <button className="sm-btn sm-btn--ghost" disabled={step === STEPS.length - 1} onClick={() => setStep((s) => Math.min(STEPS.length - 1, s + 1))}>→</button>
            </div>
          </main>
        </div>
      )}
    </div>
  )
}
