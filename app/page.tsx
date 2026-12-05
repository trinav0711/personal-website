import Link from "next/link";

export default function Home() {
  return (
    <main className="shell page">
      <section className="hero">
        <div>
          <div className="eyebrow">Trinav Bhattacharyya · New York, NY · Open to opportunities</div>
          <h1>Systems.<br /><span>Intelligence.</span><br />Scale.</h1>
          <p className="hero-summary">
            Software engineer and MS CS (ML track) student at Columbia University, graduating in December 2026. I build
            reliability-critical distributed systems, latency-sensitive C++,
            and production AI applications.
          </p>
          <div className="hero-actions">
            <Link className="button button-primary" href="/resume">View resume <span>→</span></Link>
            <a className="button" href="https://github.com/trinav0711" target="_blank" rel="noreferrer">GitHub <span>↗</span></a>
            <a className="button" href="https://linkedin.com/in/trinavb" target="_blank" rel="noreferrer">LinkedIn <span>↗</span></a>
          </div>
        </div>
        <aside className="hero-terminal" aria-label="Candidate profile">
          <div className="terminal-bar">
            <span className="terminal-dot" /><span className="terminal-dot" /><span className="terminal-dot" />
          </div>
          <div className="terminal-content">
            <div className="terminal-row"><span>status</span><strong>STEM OPT starting 01/18/2027</strong></div>
            <div className="terminal-row"><span>degree</span><strong>MS CS (ML) · 2026</strong></div>
            <div className="terminal-row"><span>core</span><strong>C++ / Java / Python</strong></div>
            <div className="terminal-row"><span>systems</span><strong>distributed / low-latency</strong></div>
            <div className="terminal-row"><span>cloud</span><strong>AWS / GCP</strong></div>
            <div className="terminal-row"><span>agents</span><strong>Claude Code / Codex</strong></div>
            <div className="terminal-row"><span>research</span><strong>AI / security / XAI</strong></div>
          </div>
        </aside>
      </section>

      <section className="section">
        <div className="section-heading">
          <div>
            <div className="eyebrow">Role fit</div>
            <h2>Built across the stack</h2>
          </div>
        </div>
        <div className="role-grid">
          <article className="role-card">
            <span className="role-index">01 / 03</span>
            <h3>Quantitative Developer</h3>
            <p>Low-latency C++, concurrency, distributed databases, performance anomaly detection, and Linux production systems.</p>
            <div className="role-tags"><span className="tag">C++</span><span className="tag">Linux</span><span className="tag">Concurrency</span></div>
          </article>
          <article className="role-card">
            <span className="role-index">02 / 03</span>
            <h3>Software Engineer / Full-Stack</h3>
            <p>Five years of systems, reliability, and ownership experience across AWS Aurora, databases, observability, and cloud infrastructure.</p>
            <div className="role-tags"><span className="tag">Java</span><span className="tag">Distributed systems</span><span className="tag">AWS</span></div>
          </article>
          <article className="role-card">
            <span className="role-index">03 / 03</span>
            <h3>AI / ML Engineer</h3>
            <p>LLM agents, causal reasoning, constrained decoding, GPU training, scientific ML, and end-to-end Python applications.</p>
            <div className="role-tags"><span className="tag">PyTorch</span><span className="tag">CUDA</span><span className="tag">LLMs</span></div>
          </article>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <div>
            <div className="eyebrow">Selected metrics</div>
            <h2>Impact, at a glance</h2>
          </div>
        </div>
        <div className="stat-grid">
          <article className="stat-card"><span className="stat-value">70%</span><span className="stat-label">deployment time reduction at AWS Aurora</span></article>
          <article className="stat-card"><span className="stat-value">100K+</span><span className="stat-label">production nodes reached by secure deployment tooling</span></article>
          <article className="stat-card"><span className="stat-value">400+</span><span className="stat-label">citations across 9 peer-reviewed publications</span></article>
          <article className="stat-card"><span className="stat-value">ICML 2026</span><span className="stat-label">co-authored paper at the AI4Law workshop</span></article>
        </div>
      </section>

      <footer className="footer">
        <span>© 2026 Trinav Bhattacharyya</span>
        <div className="footer-links">
          <a href="mailto:tb3201@columbia.edu">Email</a>
          <a href="https://github.com/trinav0711" target="_blank" rel="noreferrer">GitHub</a>
          <a href="https://linkedin.com/in/trinavb" target="_blank" rel="noreferrer">LinkedIn</a>
        </div>
      </footer>
    </main>
  );
}