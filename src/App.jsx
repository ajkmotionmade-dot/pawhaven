import './App.css'
import NavBar from './components/NavBar'
import ScrollHero from './components/ScrollHero'
import Features from './components/Features'
import Deals from './components/Deals'
import Products from './components/Products'
import Testimonials from './components/Testimonials'
import FinalCTA from './components/FinalCTA'

export default function App() {
  return (
    <>
      <NavBar />
      <ScrollHero />
      <Features />
      <Deals />
      <Products />
      <Testimonials />
      <FinalCTA />
    </>
  )
}
