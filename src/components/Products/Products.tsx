import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import './Products.css'
import draperyImg from '../../resource/Unitex/Product-Drapery.png'
import sheerImg from '../../resource/Unitex/Product-Sheer.png'
import romanImg from '../../resource/Unitex/Product-Roman.png'
import honeycombImg from '../../resource/Unitex/Product-Honeycomb.png'
import blindsImg from '../../resource/_Zeba_show1.jpeg'

export function Products() {
  const { t } = useTranslation()

  const products = [
    {
      id: 'drapery',
      image: draperyImg,
    },
    {
      id: 'sheer',
      image: sheerImg,
    },
    {
      id: 'roman',
      image: romanImg,
    },
    {
      id: 'blinds',
      image: blindsImg,
    },
    { id: 'honeycomb', image: honeycombImg },
  ]

  return (
    <section id="products" className="products">
      <div className="container">
        <div className="section-header">
          <span className="section-label">{t('products.label')}</span>
          <h2 className="section-title">{t('products.title')}</h2>
          <p className="section-subtitle">{t('productDetails.subtitle')}</p>
        </div>

        <div className="products-grid">
          {products.map((product, index) => (
            <article
              key={product.id}
              id={product.id}
              className="product-card"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <Link className={`product-image product-image--${product.id}`} to={`/products/${product.id}`} tabIndex={-1} aria-hidden="true">
                <img
                  src={product.image}
                  alt={t(`productDetails.items.${product.id}.title`)}
                  loading="lazy"
                />
              </Link>
              <div className="product-content">
                <h3 className="product-title">{t(`productDetails.items.${product.id}.title`)}</h3>
                <p className="product-description">{t(`productDetails.items.${product.id}.intro`)}</p>
                <Link className="product-card-link" to={`/products/${product.id}`}>{t('productDetails.explore')} →</Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

