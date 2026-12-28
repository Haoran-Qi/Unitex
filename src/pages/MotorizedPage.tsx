import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Header } from '../components/Header/Header'
import { Footer } from '../components/Footer/Footer'
import roomImage from '../resource/Unitex/Product-Sheer.png'
import './MotorizedPage.css'

export function MotorizedPage() {
  const { t } = useTranslation()
  const features = ['voice', 'app', 'routines']

  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [])

  return (
    <>
      <Header />
      <main className="motorized-page">
        <section className="motorized-hero" aria-labelledby="motorized-title">
          <div className="motorized-hero__content">
            <p className="motorized-eyebrow">{t('motorizedPage.label')}</p>
            <h1 id="motorized-title">{t('motorizedPage.title')}</h1>
            <p className="motorized-hero__intro">{t('motorizedPage.intro')}</p>
            <Link className="motorized-button" to="/book">{t('motorizedPage.book')}</Link>
          </div>
          <img src={roomImage} alt={t('motorizedPage.imageAlt')} />
        </section>

        <section className="motorized-connect" aria-labelledby="motorized-connect-title">
          <div className="motorized-connect__heading">
            <p className="motorized-eyebrow">{t('motorizedPage.connectLabel')}</p>
            <h2 id="motorized-connect-title">{t('motorizedPage.connectTitle')}</h2>
            <p>{t('motorizedPage.connectIntro')}</p>
          </div>
          <ul className="motorized-platforms" aria-label={t('motorizedPage.platformsLabel')}>
            <li>Apple HomeKit</li>
            <li>Amazon Alexa</li>
            <li>Google Assistant</li>
            <li>Samsung SmartThings</li>
          </ul>
          <p className="motorized-connect__note">{t('motorizedPage.compatibility')}</p>
          <div className="motorized-features">
            {features.map((feature) => (
              <article key={feature}>
                <h3>{t(`motorizedPage.features.${feature}.title`)}</h3>
                <p>{t(`motorizedPage.features.${feature}.description`)}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="motorized-consult">
          <div>
            <h2>{t('motorizedPage.consultTitle')}</h2>
            <p>{t('motorizedPage.consultDescription')}</p>
          </div>
          <Link className="motorized-button" to="/book">{t('motorizedPage.book')}</Link>
        </section>
      </main>
      <Footer />
    </>
  )
}
