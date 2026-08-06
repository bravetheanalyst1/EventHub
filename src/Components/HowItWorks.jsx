import './HowItWorks.css'
import { Search, CalendarCheck, Star } from 'lucide-react'

const steps = [
  {
    id: 1,
    icon: <Search size={32} />,
    title: 'Search & Discover',
    description: 'Browse through hundreds of verified vendors by category, location, price and rating.'
  },
  {
    id: 2,
    icon: <CalendarCheck size={32} />,
    title: 'Book with Ease',
    description: 'Send a booking request directly to your preferred vendor and agree on the details.'
  },
  {
    id: 3,
    icon: <Star size={32} />,
    title: 'Enjoy & Review',
    description: 'Have an amazing event and leave a review to help others make great choices.'
  },
]

function HowItWorks() {
  return (
    <section className="how-it-works">
      <h2>How It Works</h2>
      <p>Getting the perfect vendors for your event has never been easier</p>
      <div className="steps-grid">
        {steps.map((step) => (
          <div className="step-card" key={step.id}>
            <div className="step-number">{step.id}</div>
            <div className="step-icon">{step.icon}</div>
            <h3>{step.title}</h3>
            <p>{step.description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default HowItWorks