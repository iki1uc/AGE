// AGE – Kompatibilitäts-Messung
// Prüft, ob zwei RESPO-Einheiten zusammenarbeiten können

export function AGE(respoA, respoB) {

    if (!respoA || !respoB) {
        return {
            status: "FAIL",
            reason: "RESPO fehlt",
            compatible: false
        };
    }

    // Kernwerte extrahieren
    const a = respoA.core || {};
    const b = respoB.core || {};

    // 1. Struktur-Kompatibilität
    const structureOK = a.type === b.type;

    // 2. Achsen-Kompatibilität
    const axisOK = a.axis && b.axis && a.axis === b.axis;

    // 3. Motion-Kompatibilität
    const motionOK = a.motion && b.motion && a.motion === b.motion;

    // 4. Kapital-Kompatibilität
    const capitalOK = a.cap && b.cap && Math.abs(a.cap - b.cap) <= 2;

    // 5. Teamfähigkeit
    const teamOK = structureOK && axisOK && motionOK;

    // Ergebnis
    return {
        compatible: teamOK,
        structure: structureOK ? "OK" : "Mismatch",
        axis: axisOK ? "OK" : "Mismatch",
        motion: motionOK ? "OK" : "Mismatch",
        capital: capitalOK ? "OK" : "Mismatch",
        reason: teamOK
            ? "Kompatibel – Teamarbeit möglich"
            : "Nicht kompatibel – Struktur/Achse/Motion Problem"
    };
}
