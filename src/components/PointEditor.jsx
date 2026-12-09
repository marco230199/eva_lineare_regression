import { useState } from "react";

const inputStyle = { width: "100%", padding: "8px", borderRadius: "6px", border: "1px solid #30363d", backgroundColor: "#0d1117", color: "#e6edf3", fontFamily: "'IBM Plex Mono', monospace", fontSize: "13px" };

// Akzeptiert Komma und Punkt als Dezimaltrennzeichen.
function parseDecimal(value) {
  const number = Number(String(value).trim().replace(",", "."));
  return String(value).trim() !== "" && Number.isFinite(number) ? number : NaN;
}

function formatDecimal(value) {
  return String(Number(value.toFixed(4))).replace(".", ",");
}

// Während der Eingabe wird nur ein Entwurf geändert; übernommen wird bei Enter
// oder beim Verlassen des Feldes. So kann man das Feld leeren, "-" oder "1,"
// tippen, ohne dass der alte Wert zurückspringt.
function CoordinateInput({ value, onCommit, label }) {
  const [draft, setDraft] = useState(null);
  const invalid = draft !== null && Number.isNaN(parseDecimal(draft));

  function commit() {
    const number = parseDecimal(draft);
    if (!Number.isNaN(number)) onCommit(number);
    setDraft(null);
  }

  return (
    <input
      type="text"
      inputMode="decimal"
      aria-label={label}
      value={draft ?? formatDecimal(value)}
      onFocus={(event) => { setDraft(formatDecimal(value)); event.target.select(); }}
      onChange={(event) => setDraft(event.target.value)}
      onBlur={commit}
      onKeyDown={(event) => {
        if (event.key === "Enter") event.target.blur();
        if (event.key === "Escape") { setDraft(null); event.target.blur(); }
      }}
      style={{ ...inputStyle, borderColor: invalid ? "#f85149" : "#30363d" }}
    />
  );
}

export function PointEditor({ points, onChange }) {
  return (
    <div style={{ marginTop: "18px", padding: "16px", borderRadius: "8px", border: "1px solid #30363d", backgroundColor: "#0d1117" }}>
      <div style={{ fontSize: "14px", fontWeight: "600", marginBottom: "12px" }}>Datenpunkte direkt eingeben</div>
      <div style={{ display: "grid", gap: "10px" }}>
        {points.map((point, index) => (
          <div key={point.id} style={{ display: "grid", gridTemplateColumns: "28px 14px 1fr 14px 1fr", gap: "8px", alignItems: "center", fontSize: "12px", color: "#8b949e" }}>
            <span>{`P${index + 1}`}</span>
            <span>x</span>
            <CoordinateInput label={`P${index + 1} x`} value={point.x} onCommit={(value) => onChange(point.id, "x", value)} />
            <span>y</span>
            <CoordinateInput label={`P${index + 1} y`} value={point.y} onCommit={(value) => onChange(point.id, "y", value)} />
          </div>
        ))}
      </div>
      <div style={{ color: "#8b949e", fontSize: "11px", marginTop: "10px", lineHeight: 1.4 }}>
        Wert eintippen und mit Enter bestätigen. Beim Ziehen rasten die Punkte in halben Schritten ein.
      </div>
    </div>
  );
}
