import { Link, NavLink } from 'react-router-dom'
import { ArrowRight, Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Logo } from '../brand/Logo'
import { ThemeToggle } from './ThemeToggle'
import { navItems } from '../../data/site'
import './layout.css'

export function Header() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onResize = () => {
      if (window.innerWidth > 980) setOpen(false)
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [open])

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link to="/" className="brand-link" aria-label="Structrar home" onClick={() => setOpen(false)}>
          <Logo />
        </Link>

        <button
          className="mobile-nav-toggle"
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={open}
          aria-controls="main-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>

        <nav id="main-nav" className={`main-nav ${open ? 'is-open' : ''}`} aria-label="Primary navigation">
          <ul className="nav-list">
            {navItems.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  className={({ isActive }) => `nav-link ${isActive ? 'is-active' : ''}`}
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <div className="nav-actions">
            <ThemeToggle />
            <Link to="/workspace" className="btn btn-primary btn-sm" onClick={() => setOpen(false)}>
              Start analysing <ArrowRight size={15} className="btn-arrow" aria-hidden="true" />
            </Link>
          </div>
        </nav>
      </div>
    </header>
  )
}
