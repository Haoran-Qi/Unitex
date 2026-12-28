import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import wechatIcon from '../../resource/wechat.png'
import wechatQr from '../../resource/图标/wechat.jpg'
import rednoteQr from '../../resource/图标/Rednote.JPG?url'
import emailIcon from '../../resource/email.png'
import phoneIcon from '../../resource/phone.png'
import './ContactRail.css'

export function ContactRail() {
  const { t } = useTranslation()
  const [showWechat, setShowWechat] = useState(false)
  const [showRednote, setShowRednote] = useState(false)
  const railRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!showWechat && !showRednote) return

    const closeOnOutsidePress = (event: PointerEvent) => {
      if (!railRef.current?.contains(event.target as Node)) {
        setShowWechat(false)
        setShowRednote(false)
      }
    }

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setShowWechat(false)
        setShowRednote(false)
      }
    }

    document.addEventListener('pointerdown', closeOnOutsidePress)
    document.addEventListener('keydown', closeOnEscape)
    return () => {
      document.removeEventListener('pointerdown', closeOnOutsidePress)
      document.removeEventListener('keydown', closeOnEscape)
    }
  }, [showWechat, showRednote])

  return (
    <aside ref={railRef} className="contact-rail" aria-label={t('contactRail.label')}>
      <div className="contact-rail__wechat">
        <button
          type="button"
          className="contact-rail__item"
          aria-label={t('contactRail.wechat')}
          aria-expanded={showWechat}
          onClick={() => {
            setShowWechat(!showWechat)
            setShowRednote(false)
          }}
          onBlur={(event) => {
            if (!event.currentTarget.parentElement?.contains(event.relatedTarget)) setShowWechat(false)
          }}
        >
          <img src={wechatIcon} alt="" />
        </button>
        {showWechat && (
          <div className="contact-rail__popover">
            <img src={wechatQr} alt={t('contactRail.wechatQr')} />
            <p>WeChat · Unitexdesign</p>
          </div>
        )}
      </div>
      <div className="contact-rail__wechat">
        <button
          type="button"
          className="contact-rail__item"
          aria-label={t('contactRail.rednote')}
          aria-expanded={showRednote}
          onClick={() => {
            setShowRednote(!showRednote)
            setShowWechat(false)
          }}
          onBlur={(event) => {
            if (!event.currentTarget.parentElement?.contains(event.relatedTarget)) setShowRednote(false)
          }}
        >
          <span className="contact-rail__rednote" aria-hidden="true">小红书</span>
        </button>
        {showRednote && (
          <div className="contact-rail__popover contact-rail__popover--rednote">
            <div className="contact-rail__rednote-qr">
              <img src={rednoteQr} alt={t('contactRail.rednoteQr')} />
            </div>
            <p>Unitex Design 优纺窗帘</p>
            <p>{t('contactRail.rednoteId')} 49322881332</p>
          </div>
        )}
      </div>
      <a className="contact-rail__item" href="mailto:info@unitexcurtain.com" aria-label={t('contactRail.email')} title={t('contactRail.email')}>
        <img src={emailIcon} alt="" />
      </a>
      <a className="contact-rail__item" href="https://wa.me/14374889449" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" title="WhatsApp">
        <span className="contact-rail__whatsapp" aria-hidden="true">WA</span>
      </a>
      <a className="contact-rail__item" href="tel:+14374889449" aria-label={t('contactRail.phone')} title={t('contactRail.phone')}>
        <img src={phoneIcon} alt="" />
      </a>
    </aside>
  )
}
