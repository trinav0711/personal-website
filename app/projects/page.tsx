export default function ProjectsPage() {
  return (
    <main className="shell page">
      <div className="eyebrow">Selected work</div>
      <h1 className="page-title">Engineering beyond<br />theoretical limits.</h1>
      <p className="page-intro">
        Open-source software, applied AI systems, scientific computing, and
        full-stack products with reproducible, measurable outcomes.
      </p>
      <div className="project-grid">
        <article className="project-card featured">
          <div><div className="card-kicker">NSF-funded · Scientific ML</div><h3>TransJAX</h3><p>An open-source PyPI module that converts climate models from Fortran to Python JAX, enabling differentiable and GPU-accelerated simulations.</p></div>
          <div><div className="tags"><span className="tag">Python</span><span className="tag">JAX</span><span className="tag">Fortran</span><span className="tag">CUDA</span><span className="tag">Pytest</span></div><a className="project-link" href="https://github.com/AyaLahlou/TransJAX" target="_blank" rel="noreferrer">View repository ↗</a></div>
        </article>
        <article className="project-card">
          <div className="card-kicker">Open-source · ML tooling</div><h3>Py_FS</h3><p>A Python feature-selection library aggregating nature-inspired optimization methods. Used by researchers worldwide.</p>
          <div className="tags"><span className="tag">66+ stars</span><span className="tag">39+ forks</span><span className="tag">Python</span><span className="tag">scikit-learn</span></div>
          <a className="project-link" href="https://github.com/Ritam-Guha/Py_FS" target="_blank" rel="noreferrer">View repository ↗</a>
        </article>
        <article className="project-card">
          <div className="card-kicker">Full-stack · Columbia</div><h3>CUFoodie</h3><p>Restaurant discovery and review platform for Columbia students, cataloging 100+ nearby restaurants with recommendations and food trails.</p>
          <div className="tags"><span className="tag">React</span><span className="tag">Flask</span><span className="tag">PostgreSQL</span><span className="tag">GCP</span></div>
          <a className="project-link" href="https://github.com/trinav0711/CUFoodie" target="_blank" rel="noreferrer">View repository ↗</a>
        </article>
        <article className="project-card">
          <div className="card-kicker">Optimization · IEEE Access</div><h3>Mayfly–Harmony Search</h3><p>Nature-inspired feature-selection optimization combining Mayfly search with greedy harmony search for cancer detection, signature verification, and other domains.</p>
          <div className="tags"><span className="tag">150+ citations</span><span className="tag">Python</span><span className="tag">MATLAB</span></div>
          <a className="project-link" href="https://github.com/trin07/MA-HS" target="_blank" rel="noreferrer">View repository ↗</a>
        </article>
        <article className="project-card">
          <div className="card-kicker">Systems · AI</div><h3>More on GitHub</h3><p>Additional systems, machine learning, optimization, and academic projects are available through my public repositories.</p>
          <a className="project-link" href="https://github.com/trinav0711" target="_blank" rel="noreferrer">Browse all repositories ↗</a>
        </article>
      </div>
    </main>
  );
}