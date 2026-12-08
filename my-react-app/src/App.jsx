import { Suspense, lazy, useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { ThemeProvider } from "./context/ThemeContext";
import Header from "./components/Header";
import Home from "./pages/Home";
import Gallery from "./components/Gallery";
import Credits from "./pages/Credits";
import "./styles/global.css";
import "./styles/extras.css";
import "./styles/features.css";
import "./styles/variables.scss";

const ContactForm = lazy(() => import("./components/ContactForm"));

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const timer = setTimeout(() => {
        document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: "smooth" });
      }, 150);
      return () => clearTimeout(timer);
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}

function RevealManager() {
  useEffect(() => {
    const seen = new WeakSet();
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle("visible", entry.isIntersecting);
        });
      },
      { threshold: 0.2 }
    );

    const watch = () => {
      document.querySelectorAll(".section").forEach((el) => {
        if (!seen.has(el)) {
          seen.add(el);
          io.observe(el);
        }
      });
    };

    watch();
    const mo = new MutationObserver(watch);
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);

  return null;
}

function Landing() {
  return (
    <>
      <Home />
      <Gallery />
      <Suspense
        fallback={
          <section id="guestbook" className="section">
            <div className="container">
              <p className="empty">Loading guestbook...</p>
            </div>
          </section>
        }
      >
        <ContactForm />
      </Suspense>
      <Credits />
    </>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <ScrollManager />
        <RevealManager />
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/credits" element={<Credits />} />
          </Routes>
        </main>
        <footer className="footer">
          <p>Nethaniel Acebes | IT252 | MOBPROG Midterm Requirement</p>
          <p>Built with React + Vite, hosted on Vercel.</p>
        </footer>
      </BrowserRouter>
    </ThemeProvider>
  );
}
