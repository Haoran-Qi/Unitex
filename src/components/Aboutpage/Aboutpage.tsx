import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import sewingImage from '../../resource/Sewing Machine.avif'
import './Aboutpage.css'

export function Aboutpage() {
  const { t } = useTranslation()
  const steps = ['consultation', 'design', 'measurement', 'production', 'installation']

  return (
    <div className="aboutpage">
      <section className="aboutpage-hero" aria-labelledby="about-title">
        <div className="aboutpage-hero__content">
          <span className="aboutpage-eyebrow">{t('aboutpage.label')}</span>
          <h1 id="about-title">{t('aboutpage.headline')}</h1>
          <p>{t('aboutpage.intro')}</p>
          <div className="aboutpage-actions">
            <Link className="aboutpage-button" to="/book">{t('aboutpage.book')}</Link>
            <Link className="aboutpage-text-link" to="/location">{t('aboutpage.visit')} →</Link>
          </div>
        </div>
        <img src={sewingImage} alt={t('aboutpage.imageAlt')} />
      </section>

      <section className="aboutpage-story" aria-labelledby="about-story-title">
        <div>
          <span className="aboutpage-eyebrow">{t('aboutpage.storyLabel')}</span>
          <h2 id="about-story-title">{t('aboutpage.storyTitle')}</h2>
        </div>
        <div className="aboutpage-story__text">
          <p>{t('aboutpage.description1')}</p>
          <p>{t('aboutpage.description2')}</p>
          <p>{t('aboutpage.description3')}</p>
          <p>{t('aboutpage.description4')}</p>
        </div>
      </section>

      <section className="aboutpage-process" aria-labelledby="about-process-title">
        <div className="aboutpage-process__inner">
          <span className="aboutpage-eyebrow">{t('aboutpage.process.label')}</span>
          <h2 id="about-process-title">{t('aboutpage.process.title')}</h2>
          <p className="aboutpage-process__intro">{t('aboutpage.process.intro')}</p>
          <ol className="aboutpage-process__steps">
            {steps.map((step) => (
              <li key={step}>
                <h3>{t(`aboutpage.process.steps.${step}.title`)}</h3>
                <p>{t(`aboutpage.process.steps.${step}.description`)}</p>
              </li>
            ))}
          </ol>
          <Link className="aboutpage-button" to="/book">{t('aboutpage.book')}</Link>
        </div>
      </section>
    </div>
  )
}
