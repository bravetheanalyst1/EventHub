import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Categories from './components/Categories'
import FeaturedProviders from './components/FeaturedProviders'
import HowItWorks from './components/HowItWorks'
import Footer from './components/Footer'

function App() {
  return (
    <div className="app">
      <Navbar />
      <Hero />
      <Categories />
      <FeaturedProviders />
      <HowItWorks />
      <Footer />
    </div>
  )
}

export default App