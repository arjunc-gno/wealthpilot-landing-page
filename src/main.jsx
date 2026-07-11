import React from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowRight,
  BarChart3,
  Check,
  Database,
  Download,
  FileSpreadsheet,
  Lock,
  RefreshCw,
  ShieldCheck,
  Upload,
} from 'lucide-react';
import './styles.css';

const GUMROAD_URL = 'https://gnosisworks.gumroad.com/l/WealthPilot';

function App() {
  return (
    <main>
      <header className="nav">
        <a className="brand" href="#top" aria-label="WealthPilot home">
          <span className="brand-mark"><ArrowRight size={19} strokeWidth={3} /></span>
          <span>Wealth<span>Pilot</span></span>
        </a>
        <nav aria-label="Page navigation">
          <a href="#how">How it works</a>
          <a href="#included">Included</a>
          <a href="#faq">FAQ</a>
          <a className="nav-cta" href={GUMROAD_URL}>Start Tracking Privately</a>
        </nav>
      </header>

      <section id="top" className="hero">
        <div className="hero-copy">
          <p className="badge"><ShieldCheck size={16} /> Local-first · No bank sync · No cloud database</p>
          <h1>
            <span className="headline-brand">WealthPilot</span>
            <span className="headline-dash"> — </span>
            <span className="headline-title">
              <span>Your Personal</span>
              <span>Net Worth</span>
              <span>Tracker</span>
            </span>
          </h1>
          <p className="lead">
            A private net worth dashboard for tracking assets, debts, goals, and monthly progress without connecting financial accounts.
          </p>
          <div className="hero-actions">
            <a className="primary" href={GUMROAD_URL}>Start Tracking Privately <ArrowRight size={18} /></a>
            <a className="secondary" href="#how">See how it works</a>
          </div>
          <dl className="trust-row">
            <div><dt>No login</dt><dd>Open the app locally.</dd></div>
            <div><dt>No Plaid</dt><dd>Manual/template import.</dd></div>
            <div><dt>Your backup</dt><dd>Export after each review.</dd></div>
          </dl>
        </div>
        <figure className="hero-screen">
          <img src="/images/wealthpilot-dashboard.png" alt="WealthPilot dashboard showing net worth, assets, liabilities, debt load, and goal progress." />
        </figure>
      </section>

      <section className="privacy-band" aria-label="Privacy principles">
        <div><Lock /><strong>Your data stays on your device</strong><span>No account credentials, no cloud database, no bank connection.</span></div>
        <div><Database /><strong>Backup is your source of truth</strong><span>Export a JSON backup after every monthly review.</span></div>
        <div><BarChart3 /><strong>Clear monthly visibility</strong><span>Track net worth, debt, goals, and optional income context.</span></div>
      </section>

      <section id="how" className="section">
        <div className="section-copy">
          <p className="eyebrow">Monthly review workflow</p>
          <h2>Simple enough to use every month.</h2>
          <p>
            WealthPilot is designed around a calm monthly ritual: update your balances, import your template rows, review the dashboard, then export a backup.
          </p>
        </div>
        <div className="steps">
          {[
            ['Fill the template', 'Copy balances from your financial accounts into the WealthPilot Import Template.', FileSpreadsheet],
            ['Import locally', 'Paste accounts, monthly balances, debts, goals, and optional income context into the app.', Upload],
            ['Review the dashboard', 'Confirm net worth, trend, liabilities, target progress, and balance composition.', BarChart3],
            ['Export a backup', 'Save a fresh local backup so your history stays under your control.', Download],
          ].map(([title, text, Icon], index) => (
            <article className="step" key={title}>
              <span className="step-number">{index + 1}</span>
              <Icon />
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="product-shot">
        <img src="/images/wealthpilot-onboarding.png" alt="WealthPilot first-run onboarding screen with import, restore, and sample data options." />
        <div>
          <p className="eyebrow">Built for clarity</p>
          <h2>Sample data is always labeled. Real data is always yours.</h2>
          <p>
            The app avoids silent bank connections and mystery syncing. If you are looking at sample numbers, WealthPilot tells you. When you import your data, it confirms the months loaded and headline net worth.
          </p>
        </div>
      </section>

      <section id="included" className="section compact">
        <div className="section-copy">
          <p className="eyebrow">What you get</p>
          <h2>Everything needed for a private V1 dashboard.</h2>
        </div>
        <div className="included-grid">
          {[
            'Local-first WealthPilot dashboard',
            'Double-click HTML app',
            'Import workflow for accounts and monthly balances',
            'Debt, goals, income streams, properties, and monthly notes',
            'Sample data for exploration',
            'Backup/export workflow',
            'Step-by-step user guide',
            'Example backup file',
          ].map((item) => (
            <div className="included" key={item}><Check size={18} /> {item}</div>
          ))}
        </div>
      </section>

      <section className="creator">
        <div>
          <p className="eyebrow">From G-Nosis Systems</p>
          <h2>Built by an operator who wanted financial clarity without another cloud finance app.</h2>
        </div>
        <p>
          I’m Arjun Chackerbutty, founder of G-Nosis Systems. I build practical AI and workflow tools for operators, professionals, and small business owners who want more clarity, less manual chaos, and better control over their systems.
        </p>
      </section>

      <section id="faq" className="section faq-section">
        <div className="section-copy">
          <p className="eyebrow">Questions</p>
          <h2>FAQ</h2>
        </div>
        <div className="faq-grid">
          <article><h3>Does WealthPilot connect to my bank?</h3><p>No. WealthPilot V1 uses manual/template import. There is no Plaid connection, credential storage, or account linking.</p></article>
          <article><h3>Where is my data stored?</h3><p>The app stores data locally in your browser. Your exported JSON backup is the durable copy you control.</p></article>
          <article><h3>Can I use sample data first?</h3><p>Yes. Sample mode is clearly labeled so example numbers are never mistaken for your real net worth.</p></article>
          <article><h3>What if I make an import mistake?</h3><p>WealthPilot validates account IDs and reports skipped rows so you can fix your template and re-import.</p></article>
        </div>
      </section>

      <section className="final-cta">
        <p className="badge"><RefreshCw size={16} /> Launch price · $49.99</p>
        <h2>Start your private monthly net worth review.</h2>
        <p>Get the local-first dashboard, sample data, example backup, and user guide.</p>
        <a className="primary" href={GUMROAD_URL}>Start Tracking Privately <ArrowRight size={18} /></a>
      </section>

      <footer>
        <span>WealthPilot by G-Nosis Systems</span>
        <a href={GUMROAD_URL}>Gumroad checkout</a>
      </footer>
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);
