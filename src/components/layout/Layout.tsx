import { Outlet, ScrollRestoration, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import { Header } from './Header'
import { Footer } from './Footer'

const pageMeta: Record<string, { title: string; description: string }> = {
  '/': {
    title: 'Structrar — AI-powered construction intelligence',
    description: 'Analyse construction documents, assess project costs, identify discrepancies and understand project risks with AI.',
  },
  '/platform': {
    title: 'Platform | Structrar',
    description: 'Review BOQs, supplier quotations, invoices and payments in one evidence-linked workspace for residential building projects.',
  },
  '/solutions': {
    title: 'Solutions | Structrar',
    description: 'Construction document and cost review for property owners, contractors, quantity surveyors and developers in Nigeria.',
  },
  '/plans': {
    title: 'Plans and Subscription | Structrar',
    description: 'Discuss a tailored Structrar subscription arrangement around your project volume and team workflow.',
  },
  '/about': {
    title: 'About | Structrar',
    description: 'Structrar brings evidence-led construction intelligence to residential building projects in Nigeria.',
  },
  '/contact': {
    title: 'Contact support | Structrar',
    description: 'Contact Structrar support at support@structrar.com with product, subscription or project enquiries.',
  },
  '/workspace': {
    title: 'Workspace | Structrar',
    description: 'Analyse BOQs, quotations and project expenditure in the Structrar workspace.',
  },
  '/privacy': {
    title: 'Privacy policy | Structrar',
    description: 'How Structrar handles project records, AI analysis requests and contact enquiries.',
  },
  '/terms': {
    title: 'Terms of service | Structrar',
    description: 'Terms and limitations governing the use of the Structrar construction analysis workspace.',
  },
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
  const meta = pageMeta[pathname] ?? { title: 'Page not found | Structrar', description: 'Page not found on Structrar.' }

  useEffect(() => {
    document.title = meta.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', meta.description)
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', meta.title)
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', meta.description)
  }, [meta.title, meta.description])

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
