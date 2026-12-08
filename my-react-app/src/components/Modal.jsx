import { useEffect } from "react";
import { createPortal } from "react-dom";
import styles from "./Gallery.module.css";

function Modal({ isOpen, src, alt, onClose, onPrev, onNext }) {
  useEffect(() => {
    if (!isOpen) return;

    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNext();
      if (e.key === "ArrowLeft") onPrev();
    };

    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose, onNext, onPrev]);

  if (!isOpen) return null;

  const imgStyle = {
    border: "2px solid #f2a541",
    boxShadow: "0 0 50px rgba(215, 38, 61, 0.55)",
  };

  return createPortal(
    <div
      className={styles.lightbox}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Enlarged photo"
    >
      <img key={src} className={styles.zoomed} style={imgStyle} src={src} alt={alt} />
      <button
        type="button"
        className={`${styles.nav} ${styles.prev}`}
        onClick={(e) => {
          e.stopPropagation();
          onPrev();
        }}
        aria-label="Previous photo"
      >
        &#8249;
      </button>
      <button
        type="button"
        className={`${styles.nav} ${styles.next}`}
        onClick={(e) => {
          e.stopPropagation();
          onNext();
        }}
        aria-label="Next photo"
      >
        &#8250;
      </button>
      <button type="button" className={styles.close} onClick={onClose} aria-label="Close">
        &times;
      </button>
    </div>,
    document.body
  );
}

export default Modal;
