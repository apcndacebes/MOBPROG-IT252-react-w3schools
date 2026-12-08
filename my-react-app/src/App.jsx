import { useEffect } from "react";
import Header from "./components/Header";
import Home from "./pages/Home";
import Gallery from "./components/Gallery";
import ContactForm from "./components/ContactForm";
import "./styles/global.css";
import "./styles/extras.css";

function App() {
  useEffect(() => {
    const sections = document.querySelectorAll(".section");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          } else {
            entry.target.classList.remove("visible");
          }
        });
      },
      { threshold: 0.2 }
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Header />
      <main>
        <Home />
        <Gallery />
        <ContactForm />
      </main>
      <footer className="footer">
        <p>Nethaniel Acebes | IT252 | MOBPROG Midterm Requirement</p>
        <p>Built with React + Vite, hosted on Vercel.</p>
      </footer>
    </>
  );
}

export default App;
