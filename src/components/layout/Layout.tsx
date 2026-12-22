import { Outlet, ScrollRestoration, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import { Header } from './Header'
import { Footer } from './Footer'

const pageTitles: Record<string, string> = {
  '/': 'Structrar — Construction intelligence, grounded in evidence',
  '/platform': 'Platform | Structrar',
  '/solutions': 'Solutions | Structrar',
  '/plans': 'Plans and Subscription | Structrar',
  '/about': 'About | Structrar',
  '/contact': 'Contact the team | Structrar',
  '/workspace': 'Free project workspace | Structrar',
  '/privacy': 'Privacy policy | Structrar',
  '/terms': 'Terms of service | Structrar',
}

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
  }, [pathname])
  return null
}

export function Layout() {
  const { pathname } = useLocation()

  document.title = pageTitles[pathname] ?? 'Page not found | Structrar'

  return (
    <div className="app">
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main" className="site-main" tabIndex={-1}>
        <Outlet />
      </main>
      <Footer />
      <ScrollRestoration />
      <ScrollToTop />
    </div>
  )
}
