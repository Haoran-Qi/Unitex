import { useLayoutEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { Header } from '../components/Header/Header'
import { Bookpage } from '../components/Bookpage/Bookpage'
import { Footer } from '../components/Footer/Footer'


export function BookPage() {
  const location = useLocation()

  useLayoutEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [location.key])

  return (
    <>
      <Header />
      <main>
        <Bookpage />
      </main>
      <Footer />
    </>
  )
}
