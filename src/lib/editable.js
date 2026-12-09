// Achsenbereich für den Datensatz "Manuell": fest von 0 bis mindestens 10,
// wird nur größer, wenn ein Punkt außerhalb liegt.
export function editableBounds(xs, ys) {
  return {
    plotXMin: Math.min(0, Math.floor(Math.min(...xs))),
    plotXMax: Math.max(10, Math.ceil(Math.max(...xs)) + 1),
    plotYMin: Math.min(0, Math.floor(Math.min(...ys))),
    plotYMax: Math.max(10, Math.ceil(Math.max(...ys)) + 1),
  };
}

export function editableTickStep(range) {
  return range <= 20 ? 1 : range <= 50 ? 5 : range <= 100 ? 10 : 10 ** Math.ceil(Math.log10(range / 10));
}
