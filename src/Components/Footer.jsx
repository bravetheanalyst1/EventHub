import "./Footer.css";
import Logo from "./Logo";
import { Mail, Phone, MapPin } from "lucide-react";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-brand">
          <Logo color="#ffffff" width={160} height={34} />
          <p>
            The easiest way to find and book trusted vendors for your event in
            Nigeria.
          </p>
          <div className="footer-socials">
            <Mail size={20} />
            <Phone size={20} />
            <MapPin size={20} />
          </div>
        </div>

        <div className="footer-links">
          <div className="footer-col">
            <h4>Platform</h4>
            <ul>
              <li>Browse Providers</li>
              <li>How It Works</li>
              <li>Pricing</li>
              <li>List Your Service</li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Company</h4>
            <ul>
              <li>About Us</li>
              <li>Blog</li>
              <li>Careers</li>
              <li>Contact</li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Legal</h4>
            <ul>
              <li>Privacy Policy</li>
              <li>Terms of Service</li>
              <li>Cookie Policy</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2025 EventHub. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
