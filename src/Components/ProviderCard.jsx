import './ProviderCard.css'
import { MapPin, Star } from 'lucide-react'

function ProviderCard({ name, category, location, rating, reviews, image }) {
  return (
    <div className="provider-card">
      <div className="provider-image">
        <img src={image} alt={name} />
        <span className="provider-category">{category}</span>
      </div>
      <div className="provider-info">
        <h3>{name}</h3>
        <div className="provider-location">
          <MapPin size={14} />
          <span>{location}</span>
        </div>
        <div className="provider-rating">
          <Star size={14} fill="#f59e0b" color="#f59e0b" />
          <span>{rating}</span>
          <span className="provider-reviews">({reviews} reviews)</span>
        </div>
        <button className="provider-btn">View Profile</button>
      </div>
    </div>
  )
}

export default ProviderCard