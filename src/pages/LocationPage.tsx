import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Header } from '../components/Header/Header'
import { Footer } from '../components/Footer/Footer'
import { GoogleReviews } from '../components/GoogleReviews/GoogleReviews'
import './LocationPage.css'

const GOOGLE_MAPS_URL = 'https://maps.google.com/?cid=5459222830920556937'
const GOOGLE_MAPS_EMBED = 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2877.6715231934973!2d-79.39857832381325!3d43.84190837109376!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x882b2b12c5bfed01%3A0x4bc30e3d92b8e189!2sUnitex%20Design%20%E2%80%93%20Curtains%20%26%20Blinds!5e0!3m2!1sen!2sca!4v1766113167927!5m2!1sen!2sca'

export function LocationPage() {
  const { t } = useTranslation()

  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [])

  return (
    <>
      <Header />
      <main className="location-page">
        <GoogleReviews />
        <section className="location-visit" aria-labelledby="location-title">
          <div className="location-visit__inner">
            <div className="location-visit__heading">
              <span>{t('locationPage.label')}</span>
              <h1 id="location-title">{t('locationPage.title')}</h1>
              <p>{t('locationPage.description')}</p>
            </div>
            <div className="location-visit__grid">
              <div className="location-visit__details">
                <h2>{t('locationPage.showroom')}</h2>
                <p className="location-visit__address">{t('footer.address')}</p>
                <a className="location-visit__directions" href={GOOGLE_MAPS_URL} target="_blank" rel="noopener noreferrer">
                  {t('locationPage.directions')} <span aria-hidden="true">↗</span>
                </a>
                <div className="location-visit__contact">
                  <h3>{t('footer.contact_info')}</h3>
                  <a href="tel:+14374889449">437-488-9449</a>
                  <a href="https://wa.me/14374889449" target="_blank" rel="noopener noreferrer">WhatsApp · 437-488-9449</a>
                  <a href="mailto:info@unitexcurtain.com">info@unitexcurtain.com</a>
                  <p>WeChat · Unitexdesign</p>
                </div>
                <Link className="location-visit__book" to="/book">{t('locationPage.book')}</Link>
              </div>
              <iframe
                className="location-visit__map"
                src={GOOGLE_MAPS_EMBED}
                title={t('locationPage.mapTitle')}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
