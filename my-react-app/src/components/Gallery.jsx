import { useState, useMemo, useCallback, useTransition } from "react";
import styles from "./Gallery.module.css";
import Modal from "./Modal";
import withLogger from "../hoc/withLogger";

const photos = [
  { n: 1, category: "nature" },
  { n: 2, category: "nature" },
  { n: 3, category: "nature" },
  { n: 4, category: "nature" },
  { n: 5, category: "nature" },
  { n: 6, category: "city" },
  { n: 7, category: "city" },
  { n: 8, category: "city" },
];

const filters = ["all", "city", "nature"];

function Gallery() {
  const [filter, setFilter] = useState("all");
  const [open, setOpen] = useState(null);
  const [isPending, startTransition] = useTransition();

  const shown = useMemo(
    () => photos.filter((p) => (filter === "all" ? true : p.category === filter)),
    [filter]
  );

  const loop = useMemo(() => {
    const copies = Math.ceil(8 / shown.length);
    return Array.from({ length: copies }, () => shown).flat();
  }, [shown]);

  const handleFilter = useCallback((f) => {
    startTransition(() => setFilter(f));
  }, []);

  const onClose = useCallback(() => setOpen(null), []);

  const onNext = useCallback(() => {
    setOpen((cur) => {
      const i = shown.findIndex((p) => p.n === cur);
      return shown[(i + 1) % shown.length].n;
    });
  }, [shown]);

  const onPrev = useCallback(() => {
    setOpen((cur) => {
      const i = shown.findIndex((p) => p.n === cur);
      return shown[(i - 1 + shown.length) % shown.length].n;
    });
  }, [shown]);

  return (
    <section id="gallery" className="section">
      <div className="container">
        <span className="label">Chapter II</span>
        <h2 className="section-title">Gallery</h2>
        <p className="section-sub">A roll of moments. Hover to pause, click to zoom.</p>
        <div className={isPending ? "filters pending" : "filters"}>
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              className={f === filter ? "btn chip active" : "btn chip"}
              onClick={() => handleFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.film}>
        <div className={styles.reel} key={filter}>
          {[0, 1].map((copy) => (
            <div key={copy} className={styles.group} aria-hidden={copy === 1}>
              {loop.map((p, i) => (
                <figure key={`${p.n}-${i}`} className={styles.frame}>
                  <button
                    type="button"
                    className={styles.btn}
                    onClick={() => setOpen(p.n)}
                    tabIndex={copy === 1 ? -1 : 0}
                    aria-label={`Open photo ${p.n} larger`}
                  >
                    <img
                      className={styles.photo}
                      src={`/photo${p.n}.jpg`}
                      alt={copy === 0 ? `Gallery photo ${p.n} of ${photos.length}` : ""}
                    />
                  </button>
                  <span className={styles.num}>{p.n}A</span>
                </figure>
              ))}
            </div>
          ))}
        </div>
      </div>

      <Modal
        isOpen={open !== null}
        src={`/photo${open}.jpg`}
        alt={`Gallery photo ${open} of ${photos.length}, enlarged`}
        onClose={onClose}
        onNext={onNext}
        onPrev={onPrev}
      />
    </section>
  );
}

export default withLogger(Gallery, "Gallery");
