import styles from "./Gallery.module.css";

const items = [
  { id: 1, size: "big", src: "", alt: "Photo 1", bg: "linear-gradient(135deg, #d7263d, #1a0508)" },
  { id: 2, size: "", src: "", alt: "Photo 2", bg: "linear-gradient(135deg, #f2a541, #3a2208)" },
  { id: 3, size: "", src: "", alt: "Photo 3", bg: "linear-gradient(135deg, #0f6b45, #050807)" },
  { id: 4, size: "tall", src: "", alt: "Photo 4", bg: "linear-gradient(135deg, #2bff88, #0a1a14)" },
  { id: 5, size: "wide", src: "", alt: "Photo 5", bg: "linear-gradient(135deg, #8f1a2a, #0a0a0a)" },
  { id: 6, size: "", src: "", alt: "Photo 6", bg: "linear-gradient(135deg, #c97d1f, #1a0f05)" },
  { id: 7, size: "", src: "", alt: "Photo 7", bg: "linear-gradient(135deg, #1a8f6a, #0a1a14)" },
  { id: 8, size: "wide", src: "", alt: "Photo 8", bg: "linear-gradient(135deg, #d7263d, #050807)" },
];

function Gallery() {
  return (
    <section id="gallery" className="section">
      <div className="container">
        <span className="label">Chapter II</span>
        <h2 className="section-title">Gallery</h2>
        <p className="section-sub">A collage of moments.</p>
        <div className={styles.grid}>
          {items.map((item) => (
            <div
              key={item.id}
              className={`${styles.tile} ${item.size ? styles[item.size] : ""}`}
            >
              {item.src ? (
                <img className={styles.photo} src={item.src} alt={item.alt} />
              ) : (
                <div className={styles.placeholder} style={{ background: item.bg }}></div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Gallery;
