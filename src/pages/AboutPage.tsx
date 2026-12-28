import { Header } from '../components/Header/Header'
import { Aboutpage } from '../components/Aboutpage/Aboutpage'
import { Footer } from '../components/Footer/Footer'


export function AboutPage() {
  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [])

  return (
    <>
      <Header />
      <main>
        <Aboutpage />
      </main>
      <Footer />
    </>
  )
}
import { useEffect } from 'react'
