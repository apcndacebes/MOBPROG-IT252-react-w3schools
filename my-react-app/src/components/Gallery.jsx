import styles from "./Gallery.module.css";

const photos = [1, 2, 3, 4, 5, 6, 7, 8];

function Gallery() {
  return (
    <section id="gallery" className="section">
      <div className="container">
        <span className="label">Chapter II</span>
        <h2 className="section-title">Gallery</h2>
        <p className="section-sub">A roll of moments. Hover to pause.</p>
      </div>
      <div className={styles.film}>
        <div className={styles.reel}>
          {[0, 1].map((copy) => (
            <div key={copy} className={styles.group} aria-hidden={copy === 1}>
              {photos.map((n) => (
                <figure key={n} className={styles.frame}>
                  <img
                    className={styles.photo}
                    src={`/photo${n}.jpg`}
                    alt={copy === 0 ? `Gallery photo ${n} of ${photos.length}` : ""}
                  />
                  <span className={styles.num}>{n}A</span>
                </figure>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Gallery;
