import styles from "./Gallery.module.css";

const items = [
  { id: 1, size: "big", src: "/photo1.jpg", alt: "Curved tower beside a white high-rise, framed by tree branches", bg: "linear-gradient(135deg, #0f6b45, #050807)" },
  { id: 2, size: "tall", src: "/photo2.jpg", alt: "Red arched bridge over a pond in autumn light", bg: "linear-gradient(135deg, #d7263d, #1a0508)" },
  { id: 3, size: "tall", src: "/photo3.jpg", alt: "Pine trees seen from below with pink-tinted leaves", bg: "linear-gradient(135deg, #f2a541, #3a2208)" },
  { id: 4, size: "tall", src: "/photo4.jpg", alt: "Grey sea waves under a pale moon", bg: "linear-gradient(135deg, #8f1a2a, #0a0a0a)" },
  { id: 5, size: "wide", src: "/photo5.jpg", alt: "Pink sun over hazy ocean waves", bg: "linear-gradient(135deg, #c97d1f, #1a0f05)" },
  { id: 6, size: "tall", src: "/photo6.jpg", alt: "Black and white photo of broken stones on grass", bg: "linear-gradient(135deg, #1a8f6a, #0a1a14)" },
  { id: 7, size: "big", src: "/photo7.jpg", alt: "Tall skyscrapers against a blue sky", bg: "linear-gradient(135deg, #2bff88, #0a1a14)" },
  { id: 8, size: "wide", src: "/photo8.jpg", alt: "High-rise building under a teal sky", bg: "linear-gradient(135deg, #d7263d, #050807)" },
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
                <img className={styles.photo} src={item.src} alt={item.alt} loading="lazy" />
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
