import { useSyncExternalStore } from "react";
import { laserAbonnieren, laserAn, setzeLaser } from "../lib/laser";

export default function PageNav({ page, setPage, theme, toggleTheme }) {
  const laser = useSyncExternalStore(laserAbonnieren, laserAn);
  return (
    <div style={{ maxWidth: 720, margin: "0 auto 22px", display: "flex", gap: 8, flexWrap: "wrap", alignItems: 'center' }}>
      <button className={page === "gd" ? "btn btn-start" : "btn btn-dark"} onClick={() => setPage("gd")}>Lektion 1: Korrelation und Kausalität</button>
      <button className={page === "loss" ? "btn btn-start" : "btn btn-dark"} onClick={() => setPage("loss")}>Lektion 2: Lossfunktion</button>
      <button className={page === "lossM" ? "btn btn-start" : "btn btn-dark"} onClick={() => setPage("lossM")}>Lektion 2: Lossfunktion minimieren</button>
      <button className={page === "newton" ? "btn btn-start" : "btn btn-dark"} onClick={() => setPage("newton")}>Lektion 4: Newtonverfahren</button>
      <button className={page === "final" ? "btn btn-start" : "btn btn-dark"} onClick={() => setPage("final")}>Abschlussaufgabe</button>
      <button className={page === "ml" ? "btn btn-start" : "btn btn-dark"} onClick={() => setPage("ml")}>Abschlussaufgabe 2 – Zuordnungsaufgabe</button>
      <button className={page === "upload" ? "btn btn-start" : "btn btn-dark"} onClick={() => setPage("upload")}>Upload</button>
      <div style={{ flex: 1 }} />
      <button
        className="btn laser-btn"
        type="button"
        aria-pressed={laser}
        title="Mit Apple Pencil oder Maus markieren (Taste L)"
        onClick={() => setzeLaser(!laser)}
      >
        Laserpointer
      </button>
      <button
        className="btn btn-dark"
        onClick={() => toggleTheme()}
        aria-label="Toggle theme"
      >
        {theme === "light" ? "🌞 Light" : "🌙 Dark"}
      </button>
    </div>
  );
}
