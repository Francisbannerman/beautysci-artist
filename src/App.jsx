import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Purpose from './components/Purpose.jsx'
import Education from './components/Education.jsx'
import Journal from './components/Journal.jsx'
import Programmes from './components/Programmes.jsx'
import FreeResource from './components/FreeResource.jsx'
import Research from './components/Research.jsx'
import About from './components/About.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Purpose />
        <Education />
        <Journal />
        <Programmes />
        <FreeResource />
        <Research />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
