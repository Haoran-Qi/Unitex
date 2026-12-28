import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import logoImg from '../../resource/U.png'
import oekoTexImg from '../../resource/Oeko_tex.svg.png'
import mechImg from '../../resource/MECH_BlogImag.png'
import sgsImg from '../../resource/SGS.jpg'
import './Footer.css'

export function Footer() {
  const { t } = useTranslation()
  const links = [
    { to: '/', label: 'header.nav.home' },
    { to: '/#products', label: 'header.nav.product' },
    { to: '/products/motorized', label: 'header.nav.motorized' },
    { to: '/location', label: 'header.nav.location' },
    { to: '/about', label: 'header.nav.about' },
    { to: '/book', label: 'header.nav.book' },
  ]

  return (
    <footer id="contact" className="footer">
      <div className="footer-inner">
        <div className="footer-main">
          <div className="footer-brand">
            <Link to="/" className="footer-logo">
              <img src={logoImg} alt="" />
              <span>Unitex Curtain</span>
            </Link>
            <p className="footer-tagline">{t('footer.tagline')}</p>
            <h2>{t('footer.contact_info')}</h2>
            <ul className="footer-contact">
              <li><a href="tel:+14374889449">437-488-9449</a></li>
              <li><a href="mailto:info@unitexcurtain.com">info@unitexcurtain.com</a></li>
              <li><a href="https://wa.me/14374889449" target="_blank" rel="noopener noreferrer">WhatsApp · 437-488-9449</a></li>
              <li>WeChat · Unitexdesign</li>
              <li>{t('footer.address')}</li>
            </ul>
          </div>

          <nav className="footer-navigation" aria-label={t('footer.navigation')}>
            <h2>{t('footer.navigation')}</h2>
            <ul>
              {links.map((link) => (
                <li key={link.to}><Link to={link.to}>{t(link.label)}</Link></li>
              ))}
            </ul>
          </nav>

          <div className="footer-visit">
            <h2>{t('footer.visit')}</h2>
            <p>{t('footer.visitDescription')}</p>
            <Link className="footer-book" to="/book">{t('footer.book')} <span aria-hidden="true">→</span></Link>
            <div id="location" className="footer-map">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2877.6715231934973!2d-79.39857832381325!3d43.84190837109376!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x882b2b12c5bfed01%3A0x4bc30e3d92b8e189!2sUnitex%20Design%20%E2%80%93%20Curtains%20%26%20Blinds!5e0!3m2!1sen!2sca!4v1766113167927!5m2!1sen!2sca"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title={t('locationPage.mapTitle')}
                allowFullScreen
              />
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>{t('footer.copyright')}</p>
          <div className="footer-certifications">
            <img src={oekoTexImg} alt="Oeko-Tex Certification" />
            <img src={mechImg} alt="MECH Certification" />
            <img src={sgsImg} alt="SGS Certification" />
          </div>
        </div>
      </div>
    </footer>
  )
}
