import { Link } from 'react-router-dom'
import { Logo } from '../brand/Logo'
import { brand } from '../../data/site'

export function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <Link to="/" className="brand-link" aria-label="Structrar home">
            <Logo />
          </Link>
          <p className="footer-tagline">{brand.tagline}</p>
          <p className="footer-contact-line">
            {brand.contactEmail ? (
              <a className="footer-email" href={`mailto:${brand.contactEmail}`}>{brand.contactEmail}</a>
            ) : (
              <Link className="footer-email" to="/contact">Contact the team</Link>
            )}
          </p>
        </div>

        <div className="footer-cols">
          <div className="footer-col">
            <p className="footer-heading">Product</p>
            <ul>
              <li><Link to="/platform">Platform</Link></li>
              <li><Link to="/solutions">Solutions</Link></li>
              <li><Link to="/workspace">Start analysing</Link></li>
              <li><Link to="/plans">Plans and Subscription</Link></li>
            </ul>
          </div>
          <div className="footer-col">
            <p className="footer-heading">Company</p>
            <ul>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>
          <div className="footer-col">
            <p className="footer-heading">Legal</p>
            <ul>
              <li><Link to="/privacy">Privacy policy</Link></li>
              <li><Link to="/terms">Terms of service</Link></li>
            </ul>
          </div>
        </div>
      </div>

      <div className="container footer-bottom">
        <p className="footer-copy">© {year} {brand.name}. All rights reserved.</p>
        <p className="footer-note">Evidence before confidence.</p>
      </div>
    </footer>
  )
}
