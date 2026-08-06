import './Navbar.css'
import Logo from './Logo'

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <Logo color="#6c63ff" width={220} height={55} />
      </div>

      <ul className="navbar-links">
        <li>Home</li>
        <li>Browse Providers</li>
        <li>How It Works</li>
        <li>Pricing</li>
      </ul>

      <div className="navbar-auth">
        <button className="btn-signin">Sign In</button>
        <button className="btn-register">Register</button>
      </div>
    </nav>
  )
}

export default Navbar