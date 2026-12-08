import Header from "./components/Header";
import Home from "./pages/Home";
import Gallery from "./components/Gallery";
import ContactForm from "./components/ContactForm";
import "./styles/global.css";

function App() {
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
