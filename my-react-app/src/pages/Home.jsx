function Home() {
  return (
    <section>
      <h1>Hello, I'm Nethaniel Acebes</h1>
      <p style={{ color: "#8b93a7", marginBottom: "1.5rem" }}>
        BSIT IT252 | MOBPROG Midterm Requirement
      </p>

      <div className="project-grid">
        <div className="card">
          <h3>About Me</h3>
          <p>
            I'm currently a second year college student at Asia Pacific College, I study BSIT I'm currently 19 years old soon to be 20. I want to learn more about networking how systems work and learning more programming languages.
          </p>
        </div>
        <div className="card">
          <h3>What I'm Into</h3>
          <p>
            I have interest in playing games, reading books, going outside, and doing my own research on different kind of things.
          </p>
        </div>
      </div>
    </section>
  );
}

export default Home;
