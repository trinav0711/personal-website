import Link from "next/link";

export default function Home() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-24">
      <h1 className="text-3xl font-semibold tracking-tight">
        Trinav Bhattacharyya
      </h1>

      <p className="mt-2 text-lg text-zinc-600">
        Software Engineer · Distributed Systems · Low-latency Systems · Web development · Machine Learning
      </p>

      <p className="mt-6 text-base leading-7 text-zinc-700">
        I am a Software Engineer with <b><i>3+ years of experience at Amazon Web Services&apos; Aurora Storage</i></b> team,
        collaborating on reliability-critical distributed and low-latency database systems. Working for the market leader in
        cloud-native relational databases, I was part of a full-service team responsible for
        developing features while maintaining them in real-time via taking part in
        production on-calls. I have experience solving real-time customer issues of both
        enterprise clients such as <b><i> Disney, Netflix, Razorpay, etc.</i></b>, and other AWS customers.
      </p>
      <p className="mt-6 text-base leading-7 text-zinc-700">
        With AI complementing Software Engineers in debugging code and writing test cases, it was imperative
        to learn the fundamentals of AI, LLMs & ML, how they interact with underlying systems
        and complement developers in the future. With this in mind, I am currently pursuing a Master of Science in Computer Science
        at <b>Columbia University, New York</b> with an expected graduation in December 2026. With courseworks in AI, ML,
        NLP, Advanced C++, Discrete Math, Databases, Security & Privacy, and Algorithms, <b><i>I am specializing in Machine
        Learning and Artificial Intelligence</i></b>.
      </p>

      <p className="mt-4 text-base leading-7 text-zinc-700">
        My current research at Columbia is at the intersection of
        AI and Privacy. I am developing a comprehensive compliance benchmarking software
        for both contemporary and upcoming LLMs to build user trust and ensure adherence to
        global Privacy and AI laws. The goal is to increase trust in LLMs and make sure that language
        models strictly comply with FIPPs and OECD privacy laws. With the EU and US state AI laws
        mandating strict privacy compliance and regulation of AI systems in making critical decisions,
        the work focusing on Explainable AI (XAI) bridges the power of AI and the reasonable expectation of privacy.
      </p>

      <p className="mt-4 text-base leading-7 text-zinc-700">
        My interests include low-latency systems, databases, web & app development, security & privacy,
        and applied machine learning.
      </p>

      <div className="mt-8 flex flex-wrap gap-6 text-sm font-medium">
        <Link
          href="/resume"
          className="hover:underline"
        >
          Resume
        </Link>
        <Link
          href="/experience"
          className="hover:underline"
        >
          Experience
        </Link>
        <Link
          href="/projects"
          className="hover:underline"
        >
          Projects
        </Link>
        <Link
          href="/research"
          className="hover:underline"
        >
          Research
        </Link>
        <a
          href="https://github.com/trinav0711"
          target="_blank"
          className="hover:underline"
        >
          GitHub
        </a>
        <a
          href="https://linkedin.com/in/trinavb"
          target="_blank"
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