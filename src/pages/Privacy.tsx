import { Link } from 'react-router-dom'
import './pages.css'

export function Privacy() {
  return (
    <div className="page">
      <section className="page-hero">
        <div className="container page-hero-inner">
          <p className="section-label">Privacy</p>
          <h1 className="page-title">What this build does with your project information.</h1>
          <p className="section-lead">
            Structrar's current release is browser-first. There is no account system or project database, and the workspace does not send your records anywhere unless a deployment explicitly configures a server-side service. Contact messages are sent to Structrar support through a server-side email service when you submit the contact form.
          </p>
        </div>
      </section>

      <section className="page-section">
        <div className="container legal-layout">
          <nav className="legal-toc" aria-label="On this page">
            <p className="meta-label">On this page</p>
            <ul>
              <li><a href="#information">Information you enter</a></li>
              <li><a href="#documents">Documents you add</a></li>
              <li><a href="#storage">Storage and retention</a></li>
              <li><a href="#services">Optional services</a></li>
              <li><a href="#fonts">External resources</a></li>
              <li><a href="#control">Your controls</a></li>
            </ul>
          </nav>

          <div className="legal-body">
            <section id="information">
              <h2>Information you enter</h2>
              <p>
                Project context, BOQ lines, quotations, transactions, findings and workspace notes are entered by you or read from files you choose. The application uses them to calculate totals, group comparable items, generate review flags and answer questions in the workspace.
              </p>
              <p>
                The workspace does not require account registration. When you use the contact form, the details you submit (name, email address, organisation, subject and message) are sent to Structrar support so we can respond.
              </p>
            </section>

            <section id="documents">
              <h2>Documents you add</h2>
              <p>
                In this browser build, CSV, TSV, TXT and JSON files are read locally in your browser to detect structured rows. PDF, DOCX, XLSX and image files are listed for manual review; their contents are not extracted or uploaded by the application.
              </p>
              <p>
                Extracted rows stay in the workspace state so you can inspect and correct them. The application does not silently replace source values or treat a low-confidence extraction as verified.
              </p>
            </section>

            <section id="storage">
              <h2>Storage and retention</h2>
              <p>
                Project state is held in your browser's session storage under a Structrar key. It lasts for the current tab session and is not a permanent project archive. Closing the tab, clearing site data or starting a new session can remove it.
              </p>
              <p>
                Theme preference is stored in local storage so the site remembers light or dark mode. No authentication database or project database is part of this build.
              </p>
            </section>

            <section id="services">
              <h2>Optional services</h2>
              <p>
                A deployment may configure a server-side analyst endpoint. When configured, the workspace sends the current question, project context and structured records to that endpoint so it can forward them to a model such as Gemini. An API key is never read by client code.
              </p>
              <p>
                If no endpoint is configured, the local deterministic analyst is used and the interface labels it as such. Document extraction for formats the browser cannot safely read would also require a configured service; no such upload happens in the default build.
              </p>
            </section>

            <section id="fonts">
              <h2>External resources</h2>
              <p>
                The page loads DM Sans and DM Mono from Google Fonts. That request is made by your browser and is governed by Google's own privacy practices. The application does not send project records to the font provider.
              </p>
            </section>

            <section id="control">
              <h2>Your controls</h2>
              <ul className="plain-list">
                <li>Use the workspace without providing contact details.</li>
                <li>Clear the workspace from the workspace toolbar.</li>
                <li>Export JSON, CSV or a printable report before closing the tab.</li>
                <li>Avoid entering sensitive personal or financial details that are not needed for the review.</li>
              </ul>
              <p>
                Questions about this policy can be sent to <a href={`mailto:${'support@structrar.com'}`}>support@structrar.com</a> or through the <Link to="/contact">contact page</Link>.
              </p>
            </section>
          </div>
        </div>
      </section>
    </div>
  )
}
