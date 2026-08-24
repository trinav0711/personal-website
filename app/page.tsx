import Link from "next/link";

export default function Home() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-24">
      <h1 className="text-3xl font-semibold tracking-tight">
        Trinav Bhattacharyya
      </h1>

      <p className="mt-2 text-lg text-zinc-600">
        Software Engineer · Quantitative Developer · Distributed & Low-Latency
        Systems · AI/ML
      </p>

      <p className="mt-6 text-base leading-7 text-zinc-700">
        Software Engineer with 3+ years of experience building and operating
        reliability-critical, distributed, and latency-sensitive systems at
        AWS Aurora. Promoted to SDE II for ownership of Aurora QA
        infrastructure and customer-impacting production reliability work.
        Experienced in C++, Java, Python, Linux, distributed databases,
        concurrency, and performance optimization.
      </p>

      <p className="mt-6 text-base leading-7 text-zinc-700">
        Most recently, I worked in the Applied AI division at Sears, where I
        integrated Stripe payments and an MCP-compatible OpenAI chatbot into a
        React, Python, and MongoDB customer-support platform for AI-driven
        appliance diagnostics, repairs, and replacement orders.
      </p>

      <p className="mt-6 text-base leading-7 text-zinc-700">
        I am currently pursuing an MS in Computer Science at{" "}
        <b>Columbia University</b>, specializing in Machine Learning and
        Artificial Intelligence, with an expected graduation in December 2026.
        My coursework includes Machine Learning, NLP, Advanced C++, Algorithms,
        Security, and Probability & Statistics.
      </p>

      <p className="mt-6 text-base leading-7 text-zinc-700">
        My current research at Columbia's ARiSE Lab focuses on AI compliance,
        privacy, and Explainable AI. I am developing a constrained-decoding
        benchmark with 10,000+ scenarios to evaluate whether contemporary LLMs
        adhere to AI and privacy regulations. Previously, I worked on
        NSF-funded scientific machine learning research involving
        GPU-accelerated and differentiable simulations with Python and JAX.
      </p>

      <p className="mt-6 text-base leading-7 text-zinc-700">
        Earlier in my research career, I developed open-source machine
        learning software and published 9 peer-reviewed papers with 400+
        citations across IEEE, Springer, and Elsevier venues.
      </p>

      <p className="mt-6 text-base leading-7 text-zinc-700">
        My interests include distributed and low-latency systems, quantitative
        software engineering, databases, concurrency, AI/ML systems, and
        security & privacy.
      </p>

      <div className="mt-8 flex flex-wrap gap-6 text-sm font-medium">
        <Link href="/resume" className="hover:underline">
          Resume
        </Link>

        <Link href="/experience" className="hover:underline">
          Experience
        </Link>

        <Link href="/projects" className="hover:underline">
          Projects
        </Link>

        <Link href="/research" className="hover:underline">
          Research
        </Link>

        <a
          href="https://github.com/trinav0711"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:underline"
        >
          GitHub
        </a>

        <a
          href="https://linkedin.com/in/trinavb"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:underline"
        >
          LinkedIn
        </a>

        <a
          href="mailto:tb3201@columbia.edu"
          className="hover:underline"
        >
          Email
        </a>
      </div>
    </main>
  );
}