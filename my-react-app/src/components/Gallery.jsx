import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import styles from "./Gallery.module.css";

const photos = [1, 2, 3, 4, 5, 6, 7, 8];

function Gallery() {
  const [open, setOpen] = useState(null);

  useEffect(() => {
    if (open === null) return;

    const onKey = (e) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") setOpen((n) => (n % photos.length) + 1);
      if (e.key === "ArrowLeft") setOpen((n) => (n === 1 ? photos.length : n - 1));
    };

    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const step = (e, dir) => {
    e.stopPropagation();
    setOpen((n) => (dir === 1 ? (n % photos.length) + 1 : n === 1 ? photos.length : n - 1));
  };

  return (
    <section id="gallery" className="section">
      <div className="container">
        <span className="label">Chapter II</span>
        <h2 className="section-title">Gallery</h2>
        <p className="section-sub">A roll of moments. Hover to pause, click to zoom.</p>
      </div>
      <div className={styles.film}>
        <div className={styles.reel}>
          {[0, 1].map((copy) => (
            <div key={copy} className={styles.group} aria-hidden={copy === 1}>
              {photos.map((n) => (
                <figure key={n} className={styles.frame}>
                  <button
                    type="button"
                    className={styles.btn}
                    onClick={() => setOpen(n)}
                    tabIndex={copy === 1 ? -1 : 0}
                    aria-label={`Open photo ${n} larger`}
                  >
                    <img
                      className={styles.photo}
                      src={`/photo${n}.jpg`}
                      alt={copy === 0 ? `Gallery photo ${n} of ${photos.length}` : ""}
                    />
                  </button>
                  <span className={styles.num}>{n}A</span>
                </figure>
              ))}
            </div>
          ))}
        </div>
      </div>

      {open !== null &&
        createPortal(
          <div
            className={styles.lightbox}
            onClick={() => setOpen(null)}
            role="dialog"
            aria-modal="true"
            aria-label="Enlarged photo"
          >
            <img
              key={open}
              className={styles.zoomed}
              src={`/photo${open}.jpg`}
              alt={`Gallery photo ${open} of ${photos.length}, enlarged`}
            />
            <button
              type="button"
              className={`${styles.nav} ${styles.prev}`}
              onClick={(e) => step(e, -1)}
              aria-label="Previous photo"
            >
              &#8249;
            </button>
            <button
              type="button"
              className={`${styles.nav} ${styles.next}`}
              onClick={(e) => step(e, 1)}
              aria-label="Next photo"
            >
              &#8250;
            </button>
            <button
              type="button"
              className={styles.close}
              onClick={() => setOpen(null)}
              aria-label="Close"
            >
              &times;
            </button>
          </div>,
          document.body
        )}
    </section>
  );
}

export default Gallery;
