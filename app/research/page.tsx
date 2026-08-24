export default function ResearchPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-24">
      <h1 className="text-3xl font-semibold tracking-tight">Research</h1>

      <p className="mt-6 text-zinc-700 leading-7">
        I have conducted research in machine learning optimization, feature selection, and
        image segmentation, resulting in 9 peer-reviewed publications across IEEE, Springer,
        and Elsevier journals, with more than 400 citations. My current work at Columbia focuses on
        explainable AI and privacy, while a second project applies machine learning tooling to climate simulation.
      </p>

      <section className="mt-10">
        <h2 className="text-xl font-medium">Current Research</h2>
        <p className="mt-4 text-zinc-700 leading-7">
          I am currently a Research Assistant at the ARiSE (Advanced Research in Software Engineering)
          Lab at Columbia University. I am building a compliance benchmark for open-weight and commercial
          language models using constrained decoding and the PyArg solver. The benchmark uses more than
          10,000 scenarios to evaluate whether models follow privacy and AI laws and to support explainable analysis.
        </p>
        <ul className="mt-4 space-y-4 text-zinc-700">
          <li> • Collaborating with 2 other students and 3 faculties from Columbia, Wesleyan
            and University of South Carolina.
          </li>
          <li>
            • Evaluating models from the Claude, Gemini, and OpenAI families alongside open-weight systems.
          </li>
          <li>
            • Constructing more than 10,000 minimal-cause scenarios for privacy and AI-law compliance testing.
          </li>
          <li>
            • Using XGrammar-based constrained decoding and PyArg to trace the factors behind model behavior.
          </li>
        </ul>
        <p className="mt-4 text-sm text-zinc-600">
          Tech: Python, XGrammar, PyArg, Generative AI
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-xl font-medium">Climate Modeling Research</h2>
        <p className="mt-2 text-sm text-zinc-600">
          Gentine Lab, Columbia University · Feb 2026 - Jun 2026
        </p>
        <p className="mt-4 text-zinc-700 leading-7">
          Developed an NSF-funded open-source PyPI module that modernizes climate-model workflows by
          translating Fortran implementations into Python and JAX for differentiable, GPU-accelerated simulation.
        </p>
        <p className="mt-4 text-sm text-zinc-600">
          Tech: Python, JAX, Fortran, PyPI, Pytest
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-xl font-medium">Previous Research</h2>
        <p className="mt-4 text-zinc-700 leading-7">
        I have previously worked as a Research Assistant at the Centre for Microprocessor Applications
        Training and Research (CMATER) lab at Jadavpur University, India during my undergraduate studies.
        My work there covered machine learning optimization, stock-market prediction, feature selection,
        and image segmentation, alongside mentoring students and presenting research at conferences.
        </p>
        <ul className="mt-4 space-y-4 text-zinc-700">
          <li>
            • Built an open-source scikit-learn package that has earned 66+ GitHub stars and 39+ forks.
          </li>
          <li>
            • Published nine peer-reviewed papers with more than 400 citations and guided four students.
          </li>
          <li>
            • Presented findings at three or more conferences and investigated stock prediction, image segmentation, and feature selection.
          </li>
        </ul>
        <p className="mt-4 text-sm text-zinc-600">
          Tech: Python, NumPy, SciPy, scikit-learn, PyPI, MATLAB, Statistics
        </p>
        <p className="mt-4 text-sm">
          <a
            href="https://scholar.google.com/citations?user=uuB5LPEAAAAJ"
            target="_blank"
            className="underline"
          >
            View all research papers
          </a>
        </p>
      </section>
    </main>
  );
}