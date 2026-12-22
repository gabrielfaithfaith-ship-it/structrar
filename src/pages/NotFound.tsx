import { Link } from 'react-router-dom'
import { ArrowRight, FileSearch } from 'lucide-react'
import './pages.css'

export function NotFound() {
  return (
    <div className="page notfound-page">
      <div className="container notfound-inner ambient-hero">
        <p className="section-label">404</p>
        <div className="notfound-icon"><FileSearch size={28} aria-hidden="true" /></div>
        <h1 className="page-title">That page is not in this project.</h1>
        <p className="section-lead">The workspace is still open. You can start a new project, return home, or contact the team if you were expecting a different page.</p>
        <div className="page-hero-actions">
          <Link to="/workspace" className="btn btn-primary">Open workspace <ArrowRight size={16} className="btn-arrow" /></Link>
          <Link to="/" className="btn btn-secondary">Back to home</Link>
          <Link to="/contact" className="btn btn-ghost">Contact the team</Link>
        </div>
      </div>
    </div>
  )
}
