import { useState, useEffect } from "react";

function Clock() {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const time = now.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });

  return <div className="timestamp">{time}</div>;
}

function Home() {
  return (
    <>
      <section id="home" className="hero">
        <div className="neon-ring ring-1"></div>
        <div className="neon-ring ring-2"></div>
        <Clock />
        <div className="container">
          <div className="hero-content">
            <span className="label">A personal profile</span>
            <h1>
              Hello, I'm <span>Nethaniel Acebes</span>
            </h1>
            <p>
              BSIT IT252 student at Asia Pacific College. Every moment leaves a
              trace, and this is mine: my MOBPROG midterm project, built with
              React.
            </p>
            <div className="btn-row">
              <a className="btn" href="#gallery">View Gallery</a>
              <a className="btn red" href="#guestbook">Sign Guestbook</a>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="section">
        <div className="container">
          <span className="label">Chapter I</span>
          <h2 className="section-title">About Me</h2>
          <p className="section-sub">A little about who I am.</p>
          <div className="stack">
            <div className="card">
              <h3>Who I Am</h3>
              <p>
                I'm a second year college student at Asia Pacific College
                taking BSIT. I'm 19 years old, soon to be 20. I want to learn
                more about networking, how systems work, and more programming
                languages.
              </p>
            </div>
            <div className="card">
              <h3>What I'm Into</h3>
              <p>
                I enjoy playing games, reading books, going outside, and doing
                my own research on different kinds of things.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;
