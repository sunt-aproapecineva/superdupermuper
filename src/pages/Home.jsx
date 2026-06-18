import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { useI18n } from '../i18n.jsx'
import { Footer, Reveal, Figure, useLenis } from '../components/common.jsx'
import Hero from '../components/Hero.jsx'
import CV from '../components/CV.jsx'

function About() {
  const { t } = useI18n()
  return (
    <section className="about" id="about">
      <div className="u-wrap">
        <Reveal className="about__photos">
          <Figure className="about__photo" src="/about/dumitru-2.jpg" alt="Dumitru Babară" accent="#b9b3a8" ratio="4 / 5" cover />
          <Figure className="about__photo" src="/about/dumitru-1.jpg" alt={t({ ro: 'Spațiul de lucru', en: 'The workspace' })} accent="#33433a" ratio="4 / 5" cover />
        </Reveal>

        <div className="about__text">
          <Reveal><span className="u-label">{t({ ro: 'Despre', en: 'About' })}</span></Reveal>
          <Reveal as="p" className="about__lead u-display">
            {t({
              ro: <>Construiesc <span className="gloss">branduri</span> de la zero: naming, identitate, lansare. Iar de un an, și platformele AI din spate.</>,
              en: <>I build <span className="gloss">brands</span> from scratch: naming, identity, launch. And for the past year, the AI platforms behind them too.</>,
            })}
          </Reveal>
          <Reveal as="p" className="about__body">
            {t({
              ro: 'Sunt Dumitru. De zece ani construiesc branduri pentru antreprenori din Moldova, România și nu numai. Le dau nume, le desenez, le duc până la lansare. De un an scriu și softul din spate: platforme AI, de la zero. Un lucru rămâne la fel — fac lucruri care vând.',
              en: "I'm Dumitru. For ten years I've built brands for founders across Moldova, Romania and beyond. I name them, design them, take them to launch. This past year I started writing the software behind them too: AI platforms, from scratch. One thing never changes. I make work that sells.",
            })}
          </Reveal>
          <Reveal as="ul" className="about__facts">
            <li><span className="u-label">{t({ ro: 'Locație', en: 'Location' })}</span>Den Haag, NL</li>
            <li><span className="u-label">{t({ ro: 'Limbi', en: 'Languages' })}</span>RO · RU · EN</li>
            <li><span className="u-label">{t({ ro: 'Formare', en: 'Training' })}</span>Branding · ADC București</li>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function ProjectsTeaser() {
  const { t } = useI18n()
  return (
    <section className="teaser" id="work">
      <Link to="/proiecte" className="teaser__card">
        <div className="teaser__bg" aria-hidden>
          <div className="teaser__blobs">
            <span className="teaser__blob tb1" />
            <span className="teaser__blob tb2" />
            <span className="teaser__blob tb3" />
          </div>
          <div className="teaser__grid" />
        </div>
        <div className="u-wrap teaser__inner">
          <span className="u-label">{t({ ro: 'Portofoliu', en: 'Portfolio' })}</span>
          <span className="teaser__title u-display gloss">{t({ ro: 'Vezi lucrările', en: 'See the work' })}</span>
          <span className="teaser__sub">
            {t({
              ro: 'Brand systems · sales pages · strategie de lansare · platforme AI — 12 proiecte',
              en: 'Brand systems · sales pages · launch strategy · AI platforms — 12 projects',
            })}
          </span>
          <span className="teaser__btn">
            {t({ ro: 'Apasă aici', en: 'Click here' })}
            <ArrowUpRight size={18} strokeWidth={1.5} />
          </span>
        </div>
      </Link>
    </section>
  )
}

export default function Home() {
  useLenis()
  return (
    <>
      <Hero />
      <main>
        <About />
        <CV />
        <ProjectsTeaser />
      </main>
      <Footer />
    </>
  )
}
