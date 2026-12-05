export default function ExperiencePage() {
  return (
    <main className="shell page">
      <div className="eyebrow">Career history</div>
      <h1 className="page-title">Production systems.<br />Measurable impact.</h1>
      <p className="page-intro">
        Experience spanning production databases, distributed infrastructure,
        applied AI agents, and graduate-level engineering instruction.
      </p>
      <div className="timeline">
        <article className="timeline-card">
          <div><div className="card-kicker">Jun - Jul 2026</div><div className="meta">New York, NY</div></div>
          <div><h3>Sears KAlros · Forward Deployment Engineer Intern</h3><p>Applied AI Division · Home Services</p><ul>
            <li>Engineered transactional workflows for an OpenAI agent-based home-services platform using React, Python/FastAPI, MongoDB, Stripe, and MCP.</li>
            <li>Implemented persistent and event-driven payment lifecycle management and workflow publishing through Amazon SQS.</li>
          </ul><div className="tags"><span className="tag">Python</span><span className="tag">FastAPI</span><span className="tag">React</span><span className="tag">SQS</span><span className="tag">MCP</span></div></div>
        </article>
        <article className="timeline-card">
          <div><div className="card-kicker">Jun 2022 - Jul 2025</div><div className="meta">Bengaluru, India</div></div>
          <div><h3>Amazon Web Services · SDE II / I</h3><p>Aurora Storage</p><ul>
            <li>Promoted to SDE II in October 2024 for ownership of Aurora QA infrastructure and customer-impacting production reliability work.</li>
            <li>Resolved five critical MySQL undo-log defects affecting Netflix and led root-cause analysis and remediation within seven days.</li>
            <li>Built high-throughput validation infrastructure for distributed, latency-sensitive systems, cutting live-server deployment time by 70%.</li>
            <li>Enhanced latency-sensitive C++ code through performance anomaly detection, reducing chances of production downtime by 15%.</li>
            <li>Mentored an intern for six months; the production work increased database node availability by 20% through lock-free replication and a new gossip protocol.</li>
            <li>Handled secure deployment across 100,000+ production nodes using Linux Bash session tokens to retrieve live-server metadata.</li>
          </ul><div className="tags"><span className="tag">C++</span><span className="tag">Java</span><span className="tag">Linux</span><span className="tag">MySQL</span><span className="tag">Distributed systems</span></div></div>
        </article>
        <article className="timeline-card">
          <div><div className="card-kicker">Jun - Jul 2021</div><div className="meta">Bengaluru, India</div></div>
          <div><h3>Amazon Web Services · SDE Intern</h3><p>Aurora Storage</p><ul>
            <li>Designed a Java tool to collate logs and metrics from live Aurora nodes across 77 AWS zones.</li>
            <li>Stored collected telemetry in DynamoDB and built a dashboard for operational analysis.</li>
            <li>Integrated the tool into production, contributing to a full-time offer.</li>
          </ul><div className="tags"><span className="tag">Java</span><span className="tag">DynamoDB</span><span className="tag">Observability</span></div></div>
        </article>
        <article className="timeline-card">
          <div><div className="card-kicker">Jan - May 2026</div><div className="meta">New York, NY</div></div>
          <div><h3>Columbia University · Teaching Assistant II</h3><p>Design Using C++, taught by Prof. Bjarne Stroustrup</p><ul>
            <li>Supported graduate-level C++ instruction, coding sections, theoretical concepts, assignments, office hours and projects.</li>
            <li> Mentored 35 graduate students in modern C++ programming, software design, concurrency, memory management and exceptions.</li>
          </ul><div className="tags"><span className="tag">Advanced C++</span><span className="tag">Algorithms</span><span className="tag">Teaching</span></div></div>
        </article>
      </div>
      <footer className="footer"><span>Education: Columbia University · Jadavpur University</span><a className="text-link" href="/resume">See full resume →</a></footer>
    </main>
  );
}