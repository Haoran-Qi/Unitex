import { useEffect } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Header } from '../components/Header/Header'
import { Footer } from '../components/Footer/Footer'
import sheerImage from '../resource/Unitex/Product-Sheer.png'
import draperyImage from '../resource/Unitex/Product-Drapery.png'
import blindsImage from '../resource/_Zeba_show1.jpeg'
import romanImage from '../resource/Unitex/Product-Roman.png'
import honeycombImage from '../resource/Unitex/Product-Honeycomb.png'
import './ProductPage.css'

const images: Record<string, string | undefined> = {
  sheer: sheerImage,
  drapery: draperyImage,
  blinds: blindsImage,
  roman: romanImage,
  honeycomb: honeycombImage,
}

export function ProductPage() {
  const { category = '' } = useParams()
  const { t } = useTranslation()

  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [category])

  if (!Object.prototype.hasOwnProperty.call(images, category)) return <Navigate to="/" replace />

  const image = images[category]

  return (
    <>
      <Header />
      <main className="product-page">
        <div className="product-page-layout">
          <nav className="product-page-categories" aria-label={t('header.nav.product')}>
            <h2>{t('productDetails.categories')}</h2>
            {Object.keys(images).map((product) => (
              <Link
                key={product}
                to={`/products/${product}`}
                className={product === category ? 'product-page-category product-page-category--active' : 'product-page-category'}
                aria-current={product === category ? 'page' : undefined}
              >
                {t(`header.nav.${product}`)}
              </Link>
            ))}
          </nav>
          <div className="product-page-content">
            <div className={`product-page-hero ${image ? '' : 'product-page-hero--text'}`}>
              <div className="product-page-intro">
                <h1>{t(`productDetails.items.${category}.title`)}</h1>
                <p>{t(`productDetails.items.${category}.intro`)}</p>
                <Link className="product-page-button" to="/book">{t('productDetails.book')}</Link>
              </div>
              {image && (
                <img
                  src={image}
                  alt={t(`productDetails.items.${category}.title`)}
                  className={`product-page-image--${category}`}
                />
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
