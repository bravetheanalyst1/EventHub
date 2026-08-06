import './Categories.css'
import { Headphones, Camera, Mic2, UtensilsCrossed, Cake, Sparkles, Video, Flower2 } from 'lucide-react'

const categories = [
  { icon: <Headphones size={36} />, label: 'DJ' },
  { icon: <Camera size={36} />, label: 'Photographer' },
  { icon: <Mic2 size={36} />, label: 'MC' },
  { icon: <UtensilsCrossed size={36} />, label: 'Caterer' },
  { icon: <Cake size={36} />, label: 'Baker' },
  { icon: <Sparkles size={36} />, label: 'Makeup Artist' },
  { icon: <Video size={36} />, label: 'Videographer' },
  { icon: <Flower2 size={36} />, label: 'Decorator' },
]

function Categories() {
  return (
    <section className="categories">
      <h2>Browse by Category</h2>
      <p>Find the right vendor for every part of your event</p>
      <div className="categories-grid">
        {categories.map((category) => (
          <div className="category-card" key={category.label}>
            <span className="category-icon">{category.icon}</span>
            <span className="category-label">{category.label}</span>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Categories