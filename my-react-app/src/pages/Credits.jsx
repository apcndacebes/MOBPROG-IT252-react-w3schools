import { useState, useCallback } from "react";
import ProjectCard from "../components/ProjectCard";

const resources = [
  { id: 1, title: "Google Fonts", description: "Great Vibes and Playfair Display typefaces.", link: "https://fonts.google.com", isOwn: false },
  { id: 2, title: "React", description: "UI library used to build every component.", link: "https://react.dev", isOwn: false },
  { id: 3, title: "Vite", description: "Build tool and development server.", link: "https://vite.dev", isOwn: false },
  { id: 4, title: "React Router", description: "Navigation between the home page and credits page.", link: "https://reactrouter.com", isOwn: false },
  { id: 5, title: "Sass", description: "Variables and nesting for the credits styling.", link: "https://sass-lang.com", isOwn: false },
  { id: 6, title: "Vercel", description: "Hosting and deployment of the live site.", link: "https://vercel.com", isOwn: false },
  { id: 7, title: "W3Schools React Tutorial", description: "Class lessons and examples that guided the code.", link: "https://www.w3schools.com/react/", isOwn: false },
  { id: 8, title: "Claude by Anthropic", description: "AI assistant used for code generation and debugging.", link: "https://claude.ai", isOwn: false },
  { id: 9, title: "Wong Kar-wai films", description: "Visual inspiration: neon colors and film-strip mood (Chungking Express, In the Mood for Love).", link: "", isOwn: false },
  { id: 10, title: "Gallery photographs", description: "All eight gallery photos were taken by me.", link: "", isOwn: true },
];

function Credits() {
  const [selected, setSelected] = useState(null);
  const handleSelect = useCallback((title) => setSelected(title), []);

  return (
    <section id="credits" className="section credits">
      <div className="container">
        <span className="label">Chapter IV</span>
        <h2 className="section-title">Credits</h2>
        <p className="section-sub">Every resource that helped build this site.</p>

        <div className="credit-grid">
          {resources.map((item) => (
            <ProjectCard key={item.id} {...item} onSelect={handleSelect} />
          ))}
        </div>

        {selected && (
          <p className="section-sub" style={{ marginTop: "1.5rem" }}>
            Selected: {selected}
          </p>
        )}

        <p className="disclosure">
          AI disclosure: I used Claude (by Anthropic) to help generate and debug
          code for this project. I tested and edited the result myself, and the
          photos and personal text are my own.
        </p>
      </div>
    </section>
  );
}

export default Credits;
