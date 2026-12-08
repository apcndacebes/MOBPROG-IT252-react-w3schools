.grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  grid-auto-rows: 140px;
  grid-auto-flow: dense;
  gap: 10px;
}

.tile {
  position: relative;
  overflow: hidden;
  background: #000;
  border: 1px solid #1d2a24;
  transition: transform 0.3s, box-shadow 0.3s, border-color 0.3s;
}

.tile::after {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, rgba(215, 38, 61, 0.12), rgba(43, 255, 136, 0.08));
  pointer-events: none;
}

.tile:hover {
  transform: scale(1.02);
  z-index: 2;
  border-color: #f2a541;
  box-shadow: 0 0 22px rgba(215, 38, 61, 0.45);
}

.photo {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  filter: saturate(1.15) contrast(1.05);
  transition: transform 0.4s;
}

.tile:hover .photo {
  transform: scale(1.06);
}

.placeholder {
  width: 100%;
  height: 100%;
}

.wide {
  grid-column: span 2;
}

.tall {
  grid-row: span 2;
}

.big {
  grid-column: span 2;
  grid-row: span 2;
}

@media (min-width: 700px) {
  .grid {
    grid-template-columns: repeat(4, 1fr);
    grid-auto-rows: 170px;
  }
}

@media (min-width: 1000px) {
  .grid {
    grid-auto-rows: 200px;
  }
}
