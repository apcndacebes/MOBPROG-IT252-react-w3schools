import { useState } from "react";

const items = [
  { id: 1, title: "Neon Nights", caption: "Placeholder: a night photo I like.", bg: "linear-gradient(135deg, #0f8f62, #02100d)" },
  { id: 2, title: "Favorite Game", caption: "Placeholder: a screenshot of my favorite game.", bg: "linear-gradient(135deg, #19d3a0, #06201b)" },
  { id: 3, title: "Books", caption: "Placeholder: books I'm reading.", bg: "linear-gradient(135deg, #ffe14d, #1f3a12)" },
  { id: 4, title: "Outdoors", caption: "Placeholder: places I like to go.", bg: "linear-gradient(135deg, #3dffb0, #0a1a14)" },
  { id: 5, title: "Projects", caption: "Placeholder: my school projects.", bg: "linear-gradient(135deg, #0b6b55, #000000)" },
  { id: 6, title: "Research", caption: "Placeholder: things I research on my own.", bg: "linear-gradient(135deg, #c9d94a, #0a1f12)" },
];

function Gallery() {
  const [selected, setSelected] = useState(items[0]);

  return (
    <section id="gallery" className="section">
      <div className="container">
        <span className="label">Chapter II</span>
        <h2 className="section-title">Gallery</h2>
        <p className="section-sub">Select a frame to read its caption.</p>
        <div className="gallery-grid">
          {items.map((item) => (
            <div
              key={item.id}
              className={item.id === selected.id ? "frame selected" : "frame"}
              onClick={() => setSelected(item)}
            >
              <div className="frame-img" style={{ background: item.bg }}>
                {item.title}
              </div>
            </div>
          ))}
        </div>
        <p className="gallery-caption">
          <strong>{selected.title}:</strong> {selected.caption}
        </p>
      </div>
    </section>
  );
}

export default Gallery;
