import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Pain from './components/Pain'
import About from './components/About'
import Outcomes from './components/Outcomes'
import Curriculum from './components/Curriculum'
import Features from './components/Features'
import Testimonials from './components/Testimonials'
import ForWho from './components/ForWho'
import Profile from './components/Profile'
import Overview from './components/Overview'
import Pricing from './components/Pricing'
import Flow from './components/Flow'
import FAQ from './components/FAQ'
import Apply from './components/Apply'
import Footer from './components/Footer'

export default function Home() {
  return (
    <main className="overflow-x-hidden">
      <Navbar />
      <Hero />
      <Pain />
      <About />
      <Outcomes />
      <Curriculum />
      <Features />
      <Testimonials />
      <ForWho />
      <Profile />
      <Overview />
      <Pricing />
      <Flow />
      <FAQ />
      <Apply />
      <Footer />
    </main>
  )
}
