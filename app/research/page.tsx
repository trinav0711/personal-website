export default function ResearchPage() {
  return (
    <main className="shell page">
      <div className="eyebrow">Research portfolio</div>
      <h1 className="page-title">AI systems under<br />real constraints.</h1>
      <p className="page-intro">
        Research in AI governance, causal reasoning, scientific machine learning,
        optimization, and explainable model behavior.
      </p>
      <div className="research-grid">
        <article className="research-card">
          <div><div className="card-kicker">Jan 2026 - Present</div><div className="meta">ARiSE Lab · Columbia</div></div>
          <div><h3>AI, Privacy & Causal Reasoning</h3><p>Building a Python-based legal-domain reasoning framework covering 2,000+ scenarios and fine-tuning DeepSeek, Qwen, and Mistral models on NVIDIA CUDA GPUs with GRPO.</p><ul>
            <li>Co-authored work for AI4Law at ICML 2026 on shadow trading using an event-driven two-stage NLP pipeline.</li>
            <li>Identified economically linked firms from SEC 10-K filings across 30 M&A events and 217 peer firms.</li>
          </ul><div className="tags"><span className="tag">Python</span><span className="tag">CUDA</span><span className="tag">GRPO</span><span className="tag">NLP</span><span className="tag">XAI</span></div></div>
        </article>
        <article className="research-card">
          <div><div className="card-kicker">Feb - Jun 2026</div><div className="meta">Gentine Lab · Columbia</div></div>
          <div><h3>Differentiable Climate Models</h3><p>Developed an NSF-funded open-source PyPI module converting climate-model implementations from Fortran to Python JAX for GPU-accelerated, differentiable simulation.</p><div className="tags"><span className="tag">JAX</span><span className="tag">Fortran</span><span className="tag">Pytest</span><span className="tag">PyPI</span></div></div>
        </article>
        <article className="research-card">
          <div><div className="card-kicker">Jan 2020 - Apr 2022</div><div className="meta">CMATER Lab · Jadavpur University</div></div>
          <div><h3>Feature Selection & Image Segmentation</h3><p>Published nine peer-reviewed works in IEEE and Elsevier venues with more than 400 citations. Built open-source scikit-learn software and mentored undergraduate researchers.</p><ul>
            <li>66+ GitHub stars and 39+ forks across the open-source package portfolio.</li>
            <li>Studied stock prediction, feature selection, optimization, and image segmentation.</li>
          </ul><div className="tags"><span className="tag">scikit-learn</span><span className="tag">NumPy</span><span className="tag">MATLAB</span><span className="tag">Statistics</span></div></div>
        </article>
      </div>
      <footer className="footer"><span>Google Scholar · 400+ citations</span><a className="text-link" href="https://scholar.google.com/citations?user=uuB5LPEAAAAJ" target="_blank" rel="noreferrer">View publications ↗</a></footer>
    </main>
  );
}