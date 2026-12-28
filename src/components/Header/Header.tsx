import { useEffect, useRef, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import './Header.css'
import logoImg from '../../resource/U.png'

type Language = 'en' | 'zh'

const productLinks = [
  { category: 'sheer', path: '/products/sheer' },
  { category: 'drapery', path: '/products/drapery' },
  { category: 'blinds', path: '/products/blinds' },
  { category: 'roman', path: '/products/roman' },
  { category: 'honeycomb', path: '/products/honeycomb' },
]

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isLangOpen, setIsLangOpen] = useState(false)
  const [isProductOpen, setIsProductOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const productMenu = useRef<HTMLLIElement>(null)
  const productButton = useRef<HTMLButtonElement>(null)
  const location = useLocation()
  const navigate = useNavigate()
  const { t, i18n } = useTranslation()

  const languages = [
    { code: 'en' as Language, label: 'English', flag: '🇨🇦' },
    { code: 'zh' as Language, label: '中文', flag: '🇨🇳' },
  ]

  const currentLang = languages.find(l => l.code === i18n.language) || languages[0]

  const navLinks = [
    { path: '/products/motorized', labelKey: 'header.nav.motorized' },
    { path: '/location', labelKey: 'header.nav.location' },
    { path: '/about', labelKey: 'header.nav.about' },
    { path: '/book', labelKey: 'header.nav.book' },
  ]

  const searchPages = [
    { path: '/', labelKey: 'header.nav.home' },
    { path: '/#products', labelKey: 'header.nav.product' },
    ...productLinks.map(({ category, path }) => ({ path, labelKey: `header.nav.${category}` })),
    ...navLinks,
  ]
  const query = searchQuery.trim().toLocaleLowerCase()
  const searchResults = query ? searchPages.filter(({ labelKey }) =>
    ['en', 'zh'].some((language) => t(labelKey, { lng: language }).toLocaleLowerCase().includes(query)),
  ) : []

  const isActive = (path: string) => {
    return location.pathname === path
  }

  const isProductActive = isProductOpen || (location.pathname.startsWith('/products/') && location.pathname !== '/products/motorized') ||
    (location.pathname === '/' && location.hash === '#products')

  const handleLanguageSelect = (code: Language) => {
    i18n.changeLanguage(code)
    setIsLangOpen(false)
  }

  const closeMenus = () => {
    setIsMenuOpen(false)
    setIsProductOpen(false)
    setIsSearchOpen(false)
    setSearchQuery('')
  }

  useEffect(() => {
    if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView()
    else if (location.pathname === '/') window.scrollTo({ top: 0 })
  }, [location])

  useEffect(() => {
    if (!isProductOpen) return
    const closeOnOutsideClick = (event: PointerEvent) => {
      if (!productMenu.current?.contains(event.target as Node)) setIsProductOpen(false)
    }
    document.addEventListener('pointerdown', closeOnOutsideClick)
    return () => document.removeEventListener('pointerdown', closeOnOutsideClick)
  }, [isProductOpen])

  return (
    <header className="header">
      <div className="header-banner">
        <span className="banner-text">
          {t('header.banner')}
        </span>
      </div>
      <div className="header-container">
        <Link to="/" className="logo" onClick={closeMenus}>
          <img src={logoImg} alt="Unitex" className="logo-icon" />
          <span className="logo-text">Unitex Curtain</span>
        </Link>

        <nav id="main-navigation" className={`nav ${isMenuOpen ? 'nav--open' : ''}`}>
          <ul className="nav-list">
            <li>
              <Link
                to="/"
                className={`nav-link ${location.pathname === '/' && !location.hash ? 'nav-link--active' : ''}`}
                aria-current={location.pathname === '/' && !location.hash ? 'page' : undefined}
                onClick={() => {
                  closeMenus()
                  window.scrollTo({ top: 0, behavior: 'smooth' })
                }}
              >
                {t('header.nav.home')}
              </Link>
            </li>
            <li
              ref={productMenu}
              className="nav-product"
              onPointerEnter={(event) => {
                if (event.pointerType === 'mouse') setIsProductOpen(true)
              }}
              onPointerLeave={(event) => {
                if (event.pointerType === 'mouse') setIsProductOpen(false)
              }}
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) setIsProductOpen(false)
              }}
              onKeyDown={(event) => {
                if (event.key === 'Escape' && isProductOpen) {
                  setIsProductOpen(false)
                  productButton.current?.focus()
                }
              }}
            >
              <button
                ref={productButton}
                type="button"
                className={`nav-link nav-product-toggle ${isProductActive ? 'nav-link--active' : ''}`}
                aria-expanded={isProductOpen}
                aria-controls="product-links"
                onClick={() => setIsProductOpen(!isProductOpen)}
              >
                {t('header.nav.product')}
                <span className={`nav-product-arrow ${isProductOpen ? 'nav-product-arrow--open' : ''}`} aria-hidden="true" />
              </button>
              <ul id="product-links" className="nav-product-list" hidden={!isProductOpen}>
                {productLinks.map(({ category, path }) => (
                  <li key={category}>
                    <Link to={path} onClick={closeMenus}>{t(`header.nav.${category}`)}</Link>
                  </li>
                ))}
              </ul>
            </li>
            {navLinks.map((link) => (
              <li key={link.labelKey}>
                <Link
                  to={link.path}
                  className={`nav-link ${isActive(link.path) ? 'nav-link--active' : ''}`}
                  aria-current={isActive(link.path) ? 'page' : undefined}
                  onClick={closeMenus}
                >
                  {t(link.labelKey)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="header-tools">
          <form
            className="header-search"
            role="search"
            onSubmit={(event) => {
              event.preventDefault()
              if (searchResults[0]) {
                navigate(searchResults[0].path)
                closeMenus()
              }
            }}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) setIsSearchOpen(false)
            }}
            onKeyDown={(event) => {
              if (event.key === 'Escape') setIsSearchOpen(false)
            }}
          >
            <input
              type="search"
              value={searchQuery}
              onChange={(event) => { setSearchQuery(event.target.value); setIsSearchOpen(true) }}
              onFocus={() => setIsSearchOpen(true)}
              placeholder={t('header.search.placeholder')}
              aria-label={t('header.search.label')}
              aria-controls="header-search-results"
              aria-expanded={isSearchOpen && Boolean(query)}
            />
            <button type="submit" aria-label={t('header.search.label')}>⌕</button>
            {isSearchOpen && query && (
              <div className="header-search-results" id="header-search-results">
                {searchResults.length ? searchResults.map(({ path, labelKey }) => (
                  <Link key={path} to={path} onClick={closeMenus}>{t(labelKey)}</Link>
                )) : <p>{t('header.search.noResults')}</p>}
              </div>
            )}
          </form>
          <div className="language-selector" onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) setIsLangOpen(false)
          }}>
            <button
              type="button"
              className="lang-dropdown-btn"
              onClick={() => setIsLangOpen(!isLangOpen)}
              aria-label={t('header.search.language')}
              aria-expanded={isLangOpen}
            >
              <span aria-hidden="true">{currentLang.flag}</span>
              <span className="lang-label">{currentLang.label}</span>
              <span className={`lang-arrow ${isLangOpen ? 'lang-arrow--open' : ''}`} aria-hidden="true">▼</span>
            </button>
            {isLangOpen && (
              <div className="lang-dropdown">
                {languages.map((lang) => (
                  <button
                    type="button"
                    key={lang.code}
                    className={`lang-option ${i18n.language === lang.code ? 'lang-option--active' : ''}`}
                    onClick={() => handleLanguageSelect(lang.code)}
                  >
                    {lang.flag} {lang.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        <button
          className={`menu-toggle ${isMenuOpen ? 'menu-toggle--open' : ''}`}
          onClick={() => {
            setIsMenuOpen(!isMenuOpen)
            setIsProductOpen(false)
          }}
          aria-controls="main-navigation"
          aria-expanded={isMenuOpen}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </header>
  )
}
