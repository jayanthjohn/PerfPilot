const roadmap = [
  {
    index: "01",
    title: "Ingest results",
    detail: "JMeter JTL and LoadRunner CSV",
    state: "Next up",
  },
  {
    index: "02",
    title: "Ask with evidence",
    detail: "Tool-backed answers and interactive charts",
    state: "Planned",
  },
  {
    index: "03",
    title: "Detect regressions",
    detail: "Anomalies, SLA breaches and run comparison",
    state: "Planned",
  },
];

export default function Home() {
  return (
    <main className="shell">
      <header className="top">
        <span className="brand">
          <span className="mark" aria-hidden="true">
            ↗
          </span>{" "}
          PerfPilot
        </span>
        <span className="pill">
          <i aria-hidden="true" /> Phase 01 · Foundation
        </span>
      </header>
      <section className="hero" aria-labelledby="title">
        <div className="eyebrow">PERFORMANCE INTELLIGENCE</div>
        <h1 id="title">
          Make sense of
          <br />
          your <em>load tests.</em>
        </h1>
        <p>
          PerfPilot is an open-source workspace for turning test results into
          evidence-backed answers.
        </p>
        <div className="signal">
          Setup preview <span aria-hidden="true">/</span> Upload and analysis
          aren’t enabled yet
        </div>
      </section>
      <section className="roadmap" aria-label="Upcoming functionality">
        {roadmap.map((feature) => (
          <article key={feature.index} className="card">
            <div className="card-meta">
              <span>{feature.index}</span>
              <span>{feature.state}</span>
            </div>
            <h2>{feature.title}</h2>
            <p>{feature.detail}</p>
          </article>
        ))}
      </section>
      <footer>
        PerfPilot <span>Open-source performance analysis</span>
      </footer>
    </main>
  );
}
