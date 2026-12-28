import { Header } from '../components/Header/Header'
import { Gallery } from '../components/Gallery/Gallery'
import { GoogleReviews } from '../components/GoogleReviews/GoogleReviews'
import { Products } from '../components/Products/Products'
import { Footer } from '../components/Footer/Footer'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import smartRoom from '../resource/_LivingRoom_show.jpeg'
import './HomePage.css'

export function HomePage() {
  const { t } = useTranslation()

  return (
    <>
      <Header />
      <main className="home-page">
        <Gallery />
        <GoogleReviews />
        <Products />
        <section className="home-smart" aria-labelledby="home-smart-title">
          <div className="home-smart__image">
            <img src={smartRoom} alt={t('home.smartImageAlt')} loading="lazy" />
          </div>
          <div className="home-smart__content">
            <span className="home-eyebrow">{t('home.smartLabel')}</span>
            <h2 id="home-smart-title">{t('home.smartTitle')}</h2>
            <p>{t('home.smartDescription')}</p>
            <Link className="home-text-link" to="/products/motorized">{t('home.smartLink')} <span aria-hidden="true">→</span></Link>
          </div>
        </section>
        <section className="home-story" aria-labelledby="home-story-title">
          <div>
            <span className="home-eyebrow">{t('home.storyLabel')}</span>
            <h2 id="home-story-title">{t('home.storyTitle')}</h2>
          </div>
          <div>
            <p>{t('home.storyDescription')}</p>
            <Link className="home-text-link" to="/about">{t('home.storyLink')} <span aria-hidden="true">→</span></Link>
          </div>
        </section>
        <section className="home-consult" aria-labelledby="home-consult-title">
          <div>
            <h2 id="home-consult-title">{t('home.consultTitle')}</h2>
            <p>{t('home.consultDescription')}</p>
          </div>
          <Link className="home-consult__button" to="/book">{t('home.consultButton')} <span aria-hidden="true">→</span></Link>
        </section>
      </main>
      <Footer />
    </>
  )
}
