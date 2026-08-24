export default function ProjectsPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-24">
      <h1 className="text-3xl font-semibold tracking-tight">Projects</h1>

      {/* TransJAX */}
      <section className="mt-12">
        <h2 className="text-xl font-medium">TransJAX</h2>
        <p className="mt-2 text-sm text-zinc-600">
          Open-source module to convert Climate Models from Fortran to Python JAX
        </p>
        <p className="mt-4 text-zinc-700 leading-7">
          An NSF-funded open-source PyPI module for modernizing climate-model workflows. It translates
          legacy Fortran land models into Python and JAX, enabling differentiable and GPU-accelerated simulations.
        </p>
        <ul className="mt-4 space-y-2 text-zinc-700">
          <li>• Analyzes Fortran source to construct a call and dependency graph before translation.</li>
          <li>• Uses Claude Code to produce Python implementations guided by project requirements.</li>
          <li>• Generates Pytest coverage and executes the tests to check the translated code.</li>
        </ul>
        <p className="mt-4 text-sm text-zinc-600">
          Tech: Claude, MCP, Pytest, PyPI, Python, JAX, Fortran, Land Models
        </p>
        <p className="mt-4 text-sm">
          <a
            href="https://github.com/AyaLahlou/TransJAX"
            target="_blank"
            className="underline"
          >
            View on GitHub
          </a>
        </p>
      </section>

      {/* Py_FS */}
      <section className="mt-10">
        <h2 className="text-xl font-medium">Py_FS</h2>
        <p className="mt-2 text-sm text-zinc-600">
          Open-source Feature Selection Library
        </p>
        <p className="mt-4 text-zinc-700 leading-7">
          An open-source Python package for machine learning research that brings together implementations
          of nature-inspired feature-selection and optimization methods.
        </p>
        <ul className="mt-4 space-y-2 text-zinc-700">
          <li>• Earned 66+ GitHub stars and 39+ forks, with use by researchers worldwide.</li>
          <li>• Emphasizes accessible installation, reproducible results, and reduced implementation effort.</li>
          <li>• Described in a peer-reviewed Springer publication and implemented with Python, MATLAB, NumPy, SciPy, and scikit-learn.</li>
        </ul>
        <p className="mt-4 text-sm text-zinc-600">
          Tech: Python, NumPy, scikit-learn, PyPI
        </p>
        <p className="mt-4 text-sm">
          <a
            href="https://github.com/Ritam-Guha/Py_FS"
            target="_blank"
            className="underline"
          >
            View on GitHub
          </a><br></br>
          <a
            href="https://link.springer.com/chapter/10.1007/978-981-16-2543-5_42"
            target="_blank"
            className="underline"
          >
            View research paper
          </a>
        </p>
      </section>

      {/* CUFoodie */}
      <section className="mt-12">
        <h2 className="text-xl font-medium">CUFoodie</h2>
        <p className="mt-2 text-sm text-zinc-600">
          Full-stack Web Application for Columbia students
        </p>
        <p className="mt-4 text-zinc-700 leading-7">
          A full-stack application that helps Columbia students discover and review restaurants around
          the Morningside Heights campus.
        </p>
        <ul className="mt-4 space-y-2 text-zinc-700">
          <li>• Catalogs more than 100 nearby restaurants for searching and discovery.</li>
          <li>• Supports community reviews, recommended dishes, and curated food trails such as late-night snack routes.</li>
        </ul>
        <p className="mt-4 text-sm text-zinc-600">
          Tech: React, Flask, Python, JavaScript, PostgreSQL, Google Cloud
        </p>
        <p className="mt-4 text-sm">
          <a
            href="https://github.com/trinav0711/CUFoodie"
            target="_blank"
            className="underline"
          >
            View on GitHub
          </a>
        </p>
      </section>

      {/* Mayfly Optimization - Harmony Search */}
      <section className="mt-12">
        <h2 className="text-xl font-medium">Mayfly Optimization - Harmony Search</h2>
        <p className="mt-2 text-sm text-zinc-600">
          ML Optimization Algorithm
        </p>
        <p className="mt-4 text-zinc-700 leading-7">
          A nature-inspired ML optimization algorithm called Mayfly Algorithm, coupled with
          greedy local search for purpose of feature selection. Used in various domains such as
          cancer cell detection, signature verification, etc. Cited and used even after 5+ years by academic researchers.
        </p>
        <ul className="mt-4 space-y-2 text-zinc-700">
          <li>• Work published in IEEE Access journal</li>
          <li>• Accumulated 150+ citations</li>
        </ul>
        <p className="mt-4 text-sm text-zinc-600">
          Tech: Python, NumPy, SciPy, scikit-learn, MATLAB
        </p>
        <p className="mt-4 text-sm">
          <a
            href="https://github.com/trin07/MA-HS"
            target="_blank"
            className="underline"
          >
            View on GitHub
          </a><br></br>
          <a
            href="https://ieeexplore.ieee.org/abstract/document/9226476/"
            target="_blank"
            className="underline"
          >
            View research paper
          </a>
        </p>
      </section>

      {/* More Projects */}
      <section className="mt-12">
        <h2 className="text-xl font-medium">More Projects</h2>
        <p className="mt-4 text-zinc-700">
          Additional academic, systems, and machine learning projects can be
          found on my GitHub profile.
        </p>
        <p className="mt-4 text-sm">
          <a
            href="https://github.com/trinav0711"
            target="_blank"
            className="underline"
          >
            View all projects on GitHub →
          </a>
        </p>
      </section>
    </main>
  );
}