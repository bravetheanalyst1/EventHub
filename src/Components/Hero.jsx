import './Hero.css'
import heroBg from '../assets/hero-bg.jpg'

function Hero() {
  return (
    <section className="hero" style={{ backgroundImage: `url(${heroBg})` }}>
      <div className="hero-overlay">
        <div className="hero-text">
          <h1>Find the perfect vendors for your event</h1>
          <p>DJs, photographers, MCs, cooks and more — all in one place. Book with confidence.</p>
          <div className="hero-bottom">
            <div className="hero-buttons">
              <button className="btn-primary">Find Vendors</button>
              <button className="btn-secondary">List Your Service</button>
            </div>
            <div className="hero-search">
              <input type="text" placeholder="Search for a DJ, photographer, MC..." />
              <button>Search</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero