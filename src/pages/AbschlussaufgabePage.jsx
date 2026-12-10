import katex from "katex";
import co2DataUrl from "../../materialien/CO2-temperatur.csv?url";

function InlineMath({ math }) {
  return (
    <span
      dangerouslySetInnerHTML={{
        __html: katex.renderToString(math, {
          displayMode: false,
          throwOnError: false,
        }),
      }}
    />
  );
}

function BlockMath({ math }) {
  return (
    <div
      dangerouslySetInnerHTML={{
        __html: katex.renderToString(math, {
          displayMode: true,
          throwOnError: false,
        }),
      }}
      style={{ margin: "10px 0" }}
    />
  );
}

const h2Style = { fontSize: "18px", fontWeight: "600", color: "#e6edf3", margin: "24px 0 10px" };
const itemStyle = { marginBottom: "10px" };

export default function AbschlussaufgabePage() {
  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#0d1117", padding: "24px", color: "#e6edf3", fontFamily: "'IBM Plex Mono', monospace" }}>
      <h1 style={{ fontFamily: "'Spectral', serif", fontSize: "clamp(24px, 5vw, 40px)", fontWeight: 600, margin: "0 0 12px", letterSpacing: "-0.02em", color: "#e6edf3" }}>
        Abschlussaufgabe
      </h1>
      <section style={{ maxWidth: "900px", margin: "0 auto", color: "#c9d1d9", textAlign: "left", lineHeight: 1.55 }}>
        <p style={{ margin: "0 0 8px" }}>
          In dieser Abschlussaufgabe wird anhand von Klimadaten analysiert, wie KI-Modelle aus Daten lernen können.
        </p>

        <h2 style={h2Style}>Aufgabe 1</h2>
        <ol type="a" style={{ margin: 0, paddingLeft: "26px" }}>
          <li style={itemStyle}>
            Lade den Datensatz{" "}
            <a href={co2DataUrl} download="CO2-temperatur.csv" style={{ color: "#58a6ff" }}>„CO2-temperatur.csv“</a>{" "}
            herunter und öffne ihn in der Simulation im Reiter „Upload“.
          </li>
          <li style={itemStyle}>
            Finde Korrelationen und Kausalitäten zwischen folgenden Daten: „years since 1850“, „cumulative CO2 emission (in billion t)“, „c02-emission(in billion t)“, „change in temperature since 1850“.
          </li>
          <li style={itemStyle}>
            Lasse dir jetzt auf der x-Achse „years since 1850“ und auf der y-Achse „change in temperature since 1850“ anzeigen.
            Finde mithilfe der Simulation eine passende Regressionsgerade und gib deren Geradengleichung an.
          </li>
          <li style={itemStyle}>
            Berechne mithilfe deiner Regressionsgeraden den Wert der vorhergesagten Temperatur für 2050 und vergleiche mit recherchierten Daten von Wissenschaftlern.
            Beurteile die Qualität deiner Vorhersage.
            Solltest du unzufrieden mit deiner Vorhersage sein, wähle eine neue Regressionsgerade und erkläre, wie du dabei vorgegangen bist.
          </li>
          <li style={itemStyle}>
            (Optional)<br />
            Wähle jetzt einen geeigneten Datensatz aus, um mithilfe linearer Regression zu berechnen, wie viel CO2 insgesamt noch ausgestoßen wird, bis die Erderwärmung <InlineMath math={String.raw`2\,^\circ\mathrm{C}`} /> erreicht.
            Beurteile, ob diese Vorgehensweise zur Berechnung der CO2-Emissionen sinnvoll ist.
          </li>
          <li>
            Sollten in den folgenden Jahren die Klimaschutzmaßnahmen nicht eingehalten werden, gehen Wissenschaftler sogar von einem noch schnelleren Anstieg der Temperatur aus.
            Näherungsweise lässt sich der Temperaturanstieg durch folgende Polynomfunktion darstellen:
            <BlockMath math={String.raw`T(x) = 0{,}000004x^3 - 0{,}00155x^2 + 0{,}2146x - 12{,}375`} />
            Dabei steht <InlineMath math="x" /> für die vergangenen Jahre seit 1850.
            Berechne mithilfe des Newtonverfahrens einen Näherungswert für das Jahr, in dem in diesem Modell <InlineMath math={String.raw`2\,^\circ\mathrm{C}`} /> erreicht würden.
          </li>
        </ol>

        <h2 style={h2Style}>Aufgabe 2</h2>
        <p style={{ margin: "0 0 8px" }}>
          Öffne nun den Reiter „Abschlussaufgabe 2 – Zuordnungsaufgabe“.
          Ordne dort die Beschreibung, wie Maschinen aus Daten lernen, auch anhand deiner eigenen Vorgehensweise in Aufgabe 1.
        </p>
        <p style={{ margin: "0 0 8px" }}>
          Erstelle eine Präsentation, die auch mit Einbezug der obigen Aufgaben sowie der Beschreibung des maschinellen Lernens in der Simulation mögliche Antworten auf die folgenden Fragen liefert:
        </p>
        <ol type="a" style={{ margin: 0, paddingLeft: "26px" }}>
          <li style={itemStyle}>Warum können KI-Modelle falsch liegen?</li>
          <li style={itemStyle}>Warum ist sehr viel Geld notwendig, um große KI-Modelle zu trainieren?</li>
          <li style={itemStyle}>Warum kann es gefährlich sein, wenn wenige ausgewählte Menschen die Kontrolle über weit verbreitete KI-Modelle haben?</li>
          <li>Warum kann KI vieles (und immer noch mehr) besser als ein Mensch?</li>
        </ol>
      </section>
    </div>
  );
}
