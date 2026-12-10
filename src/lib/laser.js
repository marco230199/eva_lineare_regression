// ------------------------------------------------------------------
// Laserpointer: Mit Apple Pencil oder Maus Bereiche markieren, um zu zeigen, wovon man gerade spricht. Die Spur
// leuchtet rot über allem und verblasst kurz nach dem Absetzen; an der Simulation ändert sich nichts.
// Vereinfachte Fassung von simulationen/website/gemeinsam/laser/laser.js (ohne 3D-Szene, Tafel und Live-Steuerung).
//
// Eingeschaltet (Knopf in der Navigation, Taste L) fängt die Seite Stift und Maus ab, bevor die Simulation sie
// bekommt. Finger bedienen alles weiter wie gewohnt, ebenso Knöpfe und Eingabefelder (auch mit Stift oder Maus,
// damit man den Laser wieder ausschalten kann).
// ------------------------------------------------------------------

const HALTEN = 400;     // ms: so lange bleibt die Spur nach dem Absetzen voll sichtbar …
const VERBLASSEN = 1100; // … und verblasst dann in dieser Zeit
const BEDIENELEMENTE = 'button, input, select, textarea, a, label';

let an = false;
let canvas = null, ctx = null;
const spuren = [];           // { id, punkte: [{ x, y }] (Bildschirm), ende: Zeitpunkt des Absetzens oder null }
let laeuft = false;          // Zeichenschleife aktiv
const zuhoerer = new Set();  // für den Knopf (useSyncExternalStore)

function groesse() {
  const dpr = Math.min(window.devicePixelRatio || 1, 3);
  canvas.width = Math.round(innerWidth * dpr);
  canvas.height = Math.round(innerHeight * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

const deckkraftNach = alter => (alter <= HALTEN ? 1 : 1 - (alter - HALTEN) / VERBLASSEN);

function strich(punkte, deckkraft) {
  if (!punkte.length) return;
  ctx.globalAlpha = deckkraft;
  ctx.lineCap = ctx.lineJoin = 'round';
  // Leuchten außen, heller Kern innen
  for (const [breite, farbe, leuchten] of [[9, 'rgba(255, 30, 30, 0.85)', 14], [3, 'rgba(255, 220, 220, 0.95)', 0]]) {
    ctx.lineWidth = breite;
    ctx.strokeStyle = farbe;
    ctx.shadowColor = 'rgba(255, 0, 0, 0.9)';
    ctx.shadowBlur = leuchten;
    ctx.beginPath();
    punkte.forEach((p, k) => (k ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)));
    if (punkte.length === 1) ctx.lineTo(punkte[0].x + 0.1, punkte[0].y);
    ctx.stroke();
  }
}

function zeichnen() {
  const jetzt = performance.now();
  ctx.clearRect(0, 0, innerWidth, innerHeight);
  for (let i = spuren.length - 1; i >= 0; i--) {
    const s = spuren[i];
    const deckkraft = deckkraftNach(s.ende === null ? 0 : jetzt - s.ende);
    if (deckkraft <= 0) {
      spuren.splice(i, 1);
      continue;
    }
    strich(s.punkte, deckkraft);
  }
  ctx.globalAlpha = 1;
  ctx.shadowBlur = 0;
  laeuft = spuren.length > 0;
  if (laeuft) requestAnimationFrame(zeichnen);
}
function anstossen() {
  if (laeuft) return;
  laeuft = true;
  requestAnimationFrame(zeichnen);
}

// Gehört dieses Ereignis dem Laser? Nur Stift und Maus, nur eingeschaltet, nicht auf Bedienelementen
const fuerLaser = event => an && (event.pointerType === 'pen' || event.pointerType === 'mouse')
  && !event.target.closest?.(BEDIENELEMENTE);
const abfangen = event => {
  event.preventDefault();
  event.stopPropagation();
};

function aufsetzen(event) {
  if (!fuerLaser(event) || event.button > 0) return;
  abfangen(event);
  spuren.push({ id: event.pointerId, punkte: [{ x: event.clientX, y: event.clientY }], ende: null });
  anstossen();
}

function bewegen(event) {
  const s = spuren.find(sp => sp.id === event.pointerId && sp.ende === null);
  if (!s) return;
  abfangen(event);
  const zusammengefasst = event.getCoalescedEvents?.();
  for (const e of zusammengefasst?.length ? zusammengefasst : [event]) {
    const letzter = s.punkte.at(-1);
    if (Math.hypot(e.clientX - letzter.x, e.clientY - letzter.y) >= 2) s.punkte.push({ x: e.clientX, y: e.clientY });
  }
}

function absetzen(event) {
  const s = spuren.find(sp => sp.id === event.pointerId && sp.ende === null);
  if (!s) return;
  abfangen(event);
  s.ende = performance.now();
}

export function setzeLaser(wert) {
  an = wert;
  document.body.classList.toggle('laser-an', an);
  if (!an) for (const s of spuren) s.ende ??= performance.now();
  zuhoerer.forEach(fn => fn());
}
export const laserAn = () => an;
export function laserAbonnieren(fn) {
  zuhoerer.add(fn);
  return () => zuhoerer.delete(fn);
}

let eingerichtet = false;
export function initLaser() {
  if (eingerichtet) return;
  eingerichtet = true;
  canvas = document.createElement('canvas');
  canvas.id = 'laserCanvas';
  canvas.setAttribute('aria-hidden', 'true');   // Spur über allem, nimmt selbst keine Berührungen an
  document.body.append(canvas);
  ctx = canvas.getContext('2d');
  groesse();
  window.addEventListener('resize', groesse);

  // In der Erfassungsphase am Fenster: kommt vor allen anderen Zuhörern (Punkte ziehen, Diagramm verschieben)
  window.addEventListener('pointerdown', aufsetzen, { capture: true });
  window.addEventListener('pointermove', bewegen, { capture: true });
  window.addEventListener('pointerup', absetzen, { capture: true });
  window.addEventListener('pointercancel', absetzen, { capture: true });
  // kein Klick und kein Kontextmenü aus einem Laserstrich
  window.addEventListener('click', event => { if (fuerLaser(event)) abfangen(event); }, { capture: true });
  window.addEventListener('contextmenu', event => { if (an && !event.target.closest?.(BEDIENELEMENTE)) event.preventDefault(); }, { capture: true });

  // Taste L am Laptop (nicht beim Tippen in ein Eingabefeld)
  window.addEventListener('keydown', event => {
    if (event.key.toLowerCase() !== 'l' || event.ctrlKey || event.metaKey || event.altKey) return;
    if (event.target.closest?.('input, textarea, select')) return;
    setzeLaser(!an);
  });
}
