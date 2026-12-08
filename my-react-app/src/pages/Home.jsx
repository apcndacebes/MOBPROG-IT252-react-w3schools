function Home() {
  return (
    <section>
      <h1>Hello, I'm Nethaniel Acebes</h1>
      <p style={{ color: "#8b93a7", marginBottom: "1.5rem" }}>
        IT student, section IT252 | MOBPROG Midterm Requirement
      </p>

      <div className="project-grid">
        <div className="card">
          <h3>About Me</h3>
          <p>
            Write 2 to 3 sentences about yourself here: your course, what you
            enjoy building, and what you want to learn.
          </p>
        </div>
        <div className="card">
          <h3>What I'm Into</h3>
          <p>
            List your interests here, like games, coding, or anything else that
            shows who you are.
          </p>
        </div>
      </div>
    </section>
  );
}

export default Home;
