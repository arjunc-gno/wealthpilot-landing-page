import React, { useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowRight,
  BarChart3,
  Calculator,
  Check,
  ClipboardCheck,
  Database,
  Download,
  FileJson,
  FileSpreadsheet,
  Gift,
  Lock,
  RefreshCw,
  ShieldCheck,
  TrendingUp,
  Upload,
  Wallet,
} from 'lucide-react';
import './styles.css';

const WEALTHPILOT_URL = 'https://gnosisworks.gumroad.com/l/WealthPilot';
const STARTER_GUMROAD_URL = 'https://gnosisworks.gumroad.com/l/net-worth-starter-kit';
const STARTER_PAGE_PATH = '/net-worth-tracker';

function setMetaDescription(content) {
  let meta = document.querySelector('meta[name="description"]');
  if (!meta) {
    meta = document.createElement('meta');
    meta.setAttribute('name', 'description');
    document.head.appendChild(meta);
  }
  meta.setAttribute('content', content);
}

function App() {
  const path = window.location.pathname.replace(/\/$/, '') || '/';

  if (path === STARTER_PAGE_PATH) {
    return <StarterPage />;
  }

  return <WealthPilotPage />;
}

function WealthPilotPage() {
  useEffect(() => {
    document.title = 'WealthPilot — Your Personal Net Worth Tracker';
    setMetaDescription('A private, local-first net worth dashboard for tracking assets, debts, goals, and monthly progress without bank sync or cloud storage.');
  }, []);

  return (
    <main>
      <header className="nav">
        <a className="brand" href="#top" aria-label="WealthPilot home">
          <span className="brand-mark"><ArrowRight size={19} strokeWidth={3} /></span>
          <span>Wealth<span>Pilot</span></span>
        </a>
        <nav aria-label="Page navigation">
          <a href={STARTER_PAGE_PATH}>Free Starter</a>
          <a href="#how">How it works</a>
          <a href="#included">Included</a>
          <a href="#faq">FAQ</a>
          <a className="nav-cta" href={WEALTHPILOT_URL}>Start Tracking Privately</a>
        </nav>
      </header>

      <section id="top" className="hero">
        <div className="hero-copy">
          <p className="badge"><ShieldCheck size={16} /> Local-first · No bank sync · No cloud database</p>
          <h1>
            <span className="headline-brand">WealthPilot</span>
            <span className="headline-dash"> — </span>
            <span className="headline-title">
              <span>Your Personal </span>
              <span>Net Worth </span>
              <span>Tracker</span>
            </span>
          </h1>
          <p className="lead">
            A private net worth dashboard for tracking assets, debts, goals, and monthly progress without connecting financial accounts.
          </p>
          <div className="hero-actions">
            <a className="primary" href={WEALTHPILOT_URL}>Start Tracking Privately <ArrowRight size={18} /></a>
            <a className="secondary" href={STARTER_PAGE_PATH}>Get the free starter</a>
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

      <section className="starter-bridge" aria-label="Free starter kit">
        <div>
          <p className="eyebrow">Start free</p>
          <h2>Need the lighter version first?</h2>
          <p>
            The GnosisWorks Net Worth Starter Kit gives you the private headline number, trend line, import template, and backup bridge into WealthPilot.
          </p>
        </div>
        <a className="secondary" href={STARTER_PAGE_PATH}>Open the free Starter page <ArrowRight size={18} /></a>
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
        <a className="primary" href={WEALTHPILOT_URL}>Start Tracking Privately <ArrowRight size={18} /></a>
      </section>

      <footer>
        <span>WealthPilot by G-Nosis Systems</span>
        <a href={STARTER_PAGE_PATH}>Free Net Worth Starter</a>
        <a href={WEALTHPILOT_URL}>Gumroad checkout</a>
      </footer>
    </main>
  );
}

function StarterPage() {
  useEffect(() => {
    document.title = 'GnosisWorks Net Worth Starter Kit — Free Private Net Worth Tracker';
    setMetaDescription('A free local-first net worth starter kit for seeing your private net worth number, monthly trend, and backup-ready path into WealthPilot.');
  }, []);

  return (
    <main className="starter-page">
      <header className="nav">
        <a className="brand" href="/" aria-label="G-Nosis WealthPilot home">
          <span className="brand-mark"><ArrowRight size={19} strokeWidth={3} /></span>
          <span>Gnosis<span>Works</span></span>
        </a>
        <nav aria-label="Net Worth Starter navigation">
          <a href="/">WealthPilot</a>
          <a href="#how-starter">How it works</a>
          <a href="#upgrade-path">Upgrade path</a>
          <a href="#starter-faq">FAQ</a>
          <a className="nav-cta" href={STARTER_GUMROAD_URL}>Get Free Kit</a>
        </nav>
      </header>

      <section className="starter-hero" style={{ '--starter-hero-image': 'url("/images/networth-starter-app.png")' }}>
        <div className="starter-hero-copy">
          <p className="badge"><Gift size={16} /> Free / pay what you want · Local-first</p>
          <h1>
            <span>GnosisWorks</span>
            <span>Net Worth</span>
            <span>Starter Kit</span>
          </h1>
          <p className="lead">
            The free, private way to see your net worth in 15 minutes without login, bank sync, or a cloud finance account.
          </p>
          <div className="hero-actions">
            <a className="primary" href={STARTER_GUMROAD_URL}>Get the Free Kit <ArrowRight size={18} /></a>
            <a className="secondary" href="/">Compare WealthPilot</a>
          </div>
          <dl className="trust-row starter-trust">
            <div><dt>Two tabs</dt><dd>Accounts and monthly balances.</dd></div>
            <div><dt>Trend line</dt><dd>Built from monthly snapshots.</dd></div>
            <div><dt>Upgrade ready</dt><dd>Backup restores into WealthPilot.</dd></div>
          </dl>
        </div>
      </section>

      <section className="privacy-band starter-band" aria-label="Starter promises">
        <div><ShieldCheck /><strong>No login or bank sync</strong><span>Open the HTML locally and paste your own template rows.</span></div>
        <div><TrendingUp /><strong>Net worth trend</strong><span>Each monthly balance set becomes another point in the line.</span></div>
        <div><FileJson /><strong>Portable backup</strong><span>Your exported backup is compatible with WealthPilot.</span></div>
      </section>

      <section id="how-starter" className="section">
        <div className="section-copy">
          <p className="eyebrow">Starter ritual</p>
          <h2>One clean workflow for your first private number.</h2>
          <p>
            The Starter Kit is intentionally narrow: add accounts, paste monthly balances, review the snapshot report, and export your backup.
          </p>
        </div>
        <div className="steps">
          {[
            ['Fill the template', 'Use the included spreadsheet to list accounts and balances for each month.', FileSpreadsheet],
            ['Paste two tabs', 'Copy rows from Accounts and Monthly Balances into the matching import box.', ClipboardCheck],
            ['Read the snapshot', 'See current net worth, asset and liability totals, movement, and coverage checks.', Calculator],
            ['Export your backup', 'Keep the JSON backup as the file you can restore later or bring into WealthPilot.', Download],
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

      <section className="product-shot starter-product-shot">
        <img src="/images/networth-starter-app.png" alt="GnosisWorks Net Worth Starter Kit first-run screen with local offline controls and starter import options." />
        <div>
          <p className="eyebrow">What the free kit includes</p>
          <h2>Useful on its own, designed to graduate cleanly.</h2>
          <p>
            You get the double-click Starter app, import template, quickstart, README, sample data, export/restore backup, monthly net worth trend, and a one-page snapshot report.
          </p>
        </div>
      </section>

      <section id="upgrade-path" className="section compact">
        <div className="section-copy">
          <p className="eyebrow">When to upgrade</p>
          <h2>Starter shows the number. WealthPilot helps run the system.</h2>
        </div>
        <div className="included-grid upgrade-grid">
          {[
            ['Debt payoff planning', 'Move beyond liabilities in net worth and model payoff progress.'],
            ['Goals and targets', 'Track emergency fund, house, retirement, and debt-free milestones.'],
            ['Income context', 'Connect cash flow and recurring income to wealth movement.'],
            ['Property tracking', 'Keep larger assets and monthly reviews in one private command center.'],
          ].map(([title, text]) => (
            <article className="upgrade-card" key={title}>
              <Wallet size={20} />
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="starter-faq" className="section faq-section">
        <div className="section-copy">
          <p className="eyebrow">Questions</p>
          <h2>FAQ</h2>
        </div>
        <div className="faq-grid">
          <article><h3>Is this the same as WealthPilot?</h3><p>No. The Starter Kit focuses on net worth headline, monthly trend, and backup. WealthPilot adds debts, goals, income, properties, and monthly review.</p></article>
          <article><h3>Do I need monthly backups for the trend?</h3><p>No. Add monthly rows to the template, paste the updated Monthly Balances tab, and the chart uses those monthly snapshots.</p></article>
          <article><h3>Why use Gumroad for a free download?</h3><p>Gumroad handles the $0+ checkout, email delivery, ZIP download, and future update notices without adding a custom account system.</p></article>
          <article><h3>Can I upgrade later?</h3><p>Yes. Starter backups use the same schema as WealthPilot, so your data comes with you when you move up.</p></article>
        </div>
      </section>

      <section className="final-cta">
        <p className="badge"><Gift size={16} /> Free · Tip optional</p>
        <h2>Get your first private net worth snapshot.</h2>
        <p>Download the Starter app, spreadsheet template, guide, README, sample backup, and upgrade-compatible backup workflow.</p>
        <a className="primary" href={STARTER_GUMROAD_URL}>Get the Free Kit <ArrowRight size={18} /></a>
      </section>

      <footer>
        <span>GnosisWorks by G-Nosis Systems</span>
        <a href="/">WealthPilot</a>
        <a href={STARTER_GUMROAD_URL}>Gumroad download</a>
      </footer>
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);
