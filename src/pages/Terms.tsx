import { Link } from 'react-router-dom'
import './pages.css'

export function Terms() {
  return (
    <div className="page">
      <section className="page-hero">
        <div className="container page-hero-inner">
          <p className="section-label">Terms of service</p>
          <h1 className="page-title">The limits of this workspace, stated plainly.</h1>
          <p className="section-lead">
            Structrar is decision-support software for reviewing construction records. These terms explain what the current build provides, what it does not, and what you remain responsible for.
          </p>
        </div>
      </section>

      <section className="page-section">
        <div className="container legal-layout">
          <nav className="legal-toc" aria-label="On this page">
            <p className="meta-label">On this page</p>
            <ul>
              <li><a href="#service">Nature of the service</a></li>
              <li><a href="#advice">Not professional advice</a></li>
              <li><a href="#records">Your records</a></li>
              <li><a href="#findings">Findings and limits</a></li>
              <li><a href="#availability">Availability and storage</a></li>
              <li><a href="#changes">Changes and contact</a></li>
            </ul>
          </nav>

          <div className="legal-body">
            <section id="service">
              <h2>Nature of the service</h2>
              <p>
                The free workspace lets you create a project, add structured records, review calculations, inspect findings and export results. It is offered without an account or payment in the current build.
              </p>
              <p>
                Tailored access is handled by direct conversation through the contact page. No prices, subscriptions, trials or payment processing are presented or charged on this website.
              </p>
            </section>

            <section id="advice">
              <h2>Not professional advice</h2>
              <p>
                Structrar does not provide certified quantity-surveying, engineering, legal, tax or financial advice. Findings are review flags generated from the records you supply and deterministic checks in application code. They do not establish fraud, defect, negligence or compliance.
              </p>
              <p>
                You remain responsible for checking source documents, confirming uncertain values and obtaining qualified professional advice before making payments, placing orders or signing contracts.
              </p>
            </section>

            <section id="records">
              <h2>Your records</h2>
              <p>
                You choose which documents and values to enter. The application does not invent missing prices, supplier data or specifications. Where a value cannot be verified, it is marked for review or left blank.
              </p>
              <p>
                Do not enter information you are not authorised to handle. Keep sensitive personal, banking or contractual details out of fields that do not need them.
              </p>
            </section>

            <section id="findings">
              <h2>Findings and limits</h2>
              <p>
                BOQ line mismatches, duplicate-record flags and similar checks are mechanical observations. A flag can be wrong if the source data is wrong, incomplete or copied twice. A resolved status is your own review decision, not a verification by Structrar.
              </p>
              <p>
                The analyst answers only from the current workspace records in the default build. If evidence is insufficient, it says so. It does not use live market prices or external supplier inventories.
              </p>
            </section>

            <section id="availability">
              <h2>Availability and storage</h2>
              <p>
                This release stores workspace state in browser session storage. It is temporary and may be cleared when the tab closes or site data is removed. Export the data and report you need to keep.
              </p>
              <p>
                The service is provided as-is. No guarantee of uninterrupted availability, permanent retention or error-free extraction is made. Optional server-side features exist only where a deployment configures them.
              </p>
            </section>

            <section id="changes">
              <h2>Changes and contact</h2>
              <p>
                As the product develops, capabilities and these terms may change. The interface will continue to distinguish deterministic calculations, human review and configured AI assistance.
              </p>
              <p>
                Questions can be sent through the <Link to="/contact">contact page</Link>. The <Link to="/privacy">privacy policy</Link> explains how information is handled in this build.
              </p>
            </section>
          </div>
        </div>
      </section>
    </div>
  )
}
