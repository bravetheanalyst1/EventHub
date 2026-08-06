import "./FeaturedProviders.css";
import ProviderCard from "./ProviderCard";

const providers = [
  {
    id: 1,
    name: "DJ xyz",
    category: "DJ",
    location: "Lagos, Nigeria",
    rating: 4.9,
    reviews: 124,
    image:
      "https://images.pexels.com/photos/28582558/pexels-photo-28582558.jpeg",
  },
  {
    id: 2,
    name: "xyzs pixels",
    category: "Photographer",
    location: "Abuja, Nigeria",
    rating: 4.8,
    reviews: 98,
    image:
      "https://images.unsplash.com/photo-1554048612-b6a482bc67e5?w=400&h=300&fit=crop",
  },
  {
    id: 3,
    name: "MC xyz",
    category: "MC",
    location: "Lagos, Nigeria",
    rating: 4.7,
    reviews: 76,
    image:
      "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=400&h=300&fit=crop",
  },
  {
    id: 4,
    name: "Chef xyz",
    category: "Caterer",
    location: "Port Harcourt, Nigeria",
    rating: 4.9,
    reviews: 112,
    image:
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=300&fit=crop",
  },
  {
    id: 5,
    name: "xyz Decors",
    category: "Decorator",
    location: "Lagos, Nigeria",
    rating: 4.8,
    reviews: 89,
    image:
      "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=400&h=300&fit=crop",
  },
  {
    id: 6,
    name: "xyz Glam",
    category: "Makeup Artist",
    location: "Abuja, Nigeria",
    rating: 4.9,
    reviews: 143,
    image:
      "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=400&h=300&fit=crop",
  },
  {
    id: 7,
    name: "Reel Moments",
    category: "Videographer",
    location: "Lagos, Nigeria",
    rating: 4.7,
    reviews: 67,
    image:
      "https://images.unsplash.com/photo-1601506521793-dc748fc80b67?w=400&h=300&fit=crop",
  },
  {
    id: 8,
    name: "xyz Cravings",
    category: "Baker",
    location: "Ibadan, Nigeria",
    rating: 4.8,
    reviews: 55,
    image:
      "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=300&fit=crop",
  },
];

function FeaturedProviders() {
  return (
    <section className="featured">
      <h2>Featured Providers</h2>
      <p>Top rated vendors trusted by thousands of clients</p>
      <div className="featured-grid">
        {providers.map((provider) => (
          <ProviderCard
            key={provider.id}
            name={provider.name}
            category={provider.category}
            location={provider.location}
            rating={provider.rating}
            reviews={provider.reviews}
            image={provider.image}
          />
        ))}
      </div>
    </section>
  );
}

export default FeaturedProviders;
