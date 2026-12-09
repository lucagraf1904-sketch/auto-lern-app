/* Erlebnis-Modus (Kennenlernen) je System, Audi A6 C7.
   Aufbau je System: intro, schema (vereinfacht, antippbar), sims (Regler oder Auswahl), flows (Schritt für Schritt).
   Jeder Text hat status "belegt" oder "unsicher" und eine Quelle (src, page). Schemata sind Vereinfachungen. */
(window.EXPLORE = window.EXPLORE || {})["audi-a6-c7"] = {

/* ====================== Aufladung (Biturbo CGQB) ====================== */
aufladung: {
  title: "Aufladung des 3.0 TDI Biturbo",
  src: "ssp604",
  intro: [
    { status: "unsicher", text: "Grundidee: Ein Turbolader nutzt die Energie des Abgases, um mehr Luft in den Motor zu pressen. Mehr Luft erlaubt mehr Kraftstoff und damit mehr Leistung. Das ist das allgemeine Prinzip und steht so nicht im Audi-Heft." },
    { status: "belegt", text: "Dein Motor hat zwei Turbolader hintereinander. Der kleinere Hochdrucklader (HD) reagiert bei niedriger Drehzahl schnell. Bei höherer Drehzahl arbeitet der Niederdrucklader (ND) mit. Eine Klappe (N529) schaltet je nach Drehzahl um.", page: "12–17" },
    { status: "belegt", text: "Der Ladedruck wird auf etwa 3,2 bar absolut geregelt. Der Motor leistet 230 kW und 650 Nm.", page: "6, 14, 16" }
  ],
  schema: {
    title: "Luft- und Abgasweg (vereinfacht)",
    note: "Vereinfachte Darstellung, nicht maßstäblich. Sie zeigt den Weg von Luft (oben) und Abgas (unten), nicht die echte Lage im Motorraum. Gleiche Farbe bedeutet gleicher Turbolader (Verdichter und Turbine sitzen auf einer Welle).",
    viewBox: "0 0 380 300",
    shapes: [
      { t: "path", id: "p-air1", d: "M56 36 H70" }, { t: "path", id: "p-air2", d: "M146 36 H162" }, { t: "path", id: "p-air3", d: "M238 36 H254" },
      { t: "path", id: "p-in", d: "M314 54 V144 H300" },
      { t: "path", id: "p-hp", d: "M200 170 V232" },
      { t: "path", id: "p-hl", d: "M162 249 H146" },
      { t: "path", id: "p-out", d: "M70 249 H56" },
      { t: "path", id: "p-bypass", d: "M290 170 V286 H108 V266", cls: "dash" },
      { t: "node", id: "air", label: ["Ansaug-", "luft"], x: 6, y: 18, w: 50, h: 36, cls: "c-air" },
      { t: "node", id: "lpc", label: ["ND-", "Verdichter"], x: 70, y: 18, w: 76, h: 36, cls: "c-lp" },
      { t: "node", id: "hpc", label: ["HD-", "Verdichter"], x: 162, y: 18, w: 76, h: 36, cls: "c-hp" },
      { t: "node", id: "llk", label: ["Ladeluft-", "kühler"], x: 254, y: 18, w: 120, h: 36, cls: "c-cool" },
      { t: "node", id: "bypassv", label: "Bypassventil", x: 162, y: 66, w: 76, h: 22, cls: "c-val" },
      { t: "node", id: "eng", label: "Motor (V6, 230 kW)", x: 70, y: 118, w: 230, h: 52, cls: "c-en" },
      { t: "node", id: "wg", label: "Wastegate", x: 70, y: 196, w: 76, h: 24, cls: "c-val" },
      { t: "node", id: "flap", label: "Klappe N529", x: 258, y: 204, w: 64, h: 26, cls: "c-val" },
      { t: "node", id: "exh", label: ["Abgas-", "anlage"], x: 6, y: 232, w: 50, h: 34, cls: "c-air" },
      { t: "node", id: "lpt", label: ["ND-", "Turbine"], x: 70, y: 232, w: 76, h: 34, cls: "c-lp" },
      { t: "node", id: "hpt", label: ["HD-Turbine", "(VTG)"], x: 162, y: 232, w: 76, h: 34, cls: "c-hp" }
    ]
  },
  info: {
    air: { title: "Ansaugluft", parts: [{ status: "unsicher", text: "Hier tritt Frischluft in das System ein. Das Luftfilter-Bauteil beschreibt das Audi-Heft nicht, es ist hier als Einstiegspunkt gezeichnet." }] },
    lpc: { title: "Niederdruck-Verdichter (ND)", page: "12–16", parts: [
      { status: "belegt", text: "Gehört zum Niederdrucklader, der mit dem Hochdrucklader in Reihe geschaltet ist. Das Verdichtergehäuse ist wassergekühlt." },
      { status: "unsicher", text: "Dass er die Luft zuerst vorverdichtet, folgt aus der Reihenschaltung. Das Schaubild auf S. 16 sollte zur Kontrolle angesehen werden." }] },
    hpc: { title: "Hochdruck-Verdichter (HD)", page: "12–15", parts: [
      { status: "belegt", text: "Gehört zum kleineren Hochdrucklader. Das Verdichtergehäuse ist wassergekühlt. Parallel zu ihm liegt ein Verdichter-Bypassventil." }] },
    bypassv: { title: "Verdichter-Bypassventil", page: "15", parts: [
      { status: "belegt", text: "Es liegt parallel zum HD-Verdichter, arbeitet selbsttätig und ist federbelastet. Es öffnet, wenn zwischen HD- und ND-Verdichter eine Druckdifferenz entsteht. Es wird nicht vom Motorsteuergerät angesteuert." }] },
    llk: { title: "Ladeluftkühler", page: "11, 16", parts: [
      { status: "belegt", text: "Im Systemschaubild mit E bezeichnet. Technische Daten nennt das Heft nicht." },
      { status: "unsicher", text: "Er kühlt die verdichtete, heiße Luft, damit mehr Luft in die Zylinder passt (allgemeines Prinzip)." }] },
    eng: { title: "Motor", page: "6, 16, 20", parts: [
      { status: "belegt", text: "230 kW bei 4250/min, 650 Nm zwischen 1500 und 2750/min. Den Ladedruck misst G31, einen zweiten Sensor liefert G447, die Ansauglufttemperatur misst G42." }] },
    hpt: { title: "HD-Turbine mit VTG", page: "12–14", parts: [
      { status: "belegt", text: "Hat eine variable Turbinengeometrie (verstellbare Leitschaufeln). Ein elektrischer Steller, angesteuert über J724, verstellt sie. Der HD-Lader ist um 90° gedreht eingebaut, hinten am Motor über dem Getriebe." },
      { status: "belegt", text: "Das Turbinengehäuse hat einen Y-Abzweig mit Flanschen für den HD-Bypass, den ND-Lader und die Abgasrückführung." }] },
    lpt: { title: "ND-Turbine", page: "12–14", parts: [
      { status: "belegt", text: "Feste Turbinengeometrie, liegt im Abgasstrom hinter dem HD-Lader im hinteren Bereich des Innen-V. Sie hat ein Wastegate." }] },
    flap: { title: "Turbinenumschaltklappe N529", page: "15, 17, 21", parts: [
      { status: "belegt", text: "Pneumatisch, also über Unterdruck, betätigt. Sie lenkt den Abgasstrom zwischen HD- und ND-Turbine und öffnet den HD-Bypass." },
      { status: "belegt", text: "Ist ihr Sitz undicht, entsteht laut Heft deutlicher Druckverlust am HD-Lader." }] },
    wg: { title: "Wastegate am ND-Lader", page: "14", parts: [
      { status: "belegt", text: "Betätigt über eine Unterdruckdose. Sie regelt den Ladedruck ab etwa 3400/min. Fällt der Unterdruck aus, regelt das System gegen die Feder in der Dose einen niedrigeren Ladedruck." }] },
    exh: { title: "Abgasanlage", page: "22", parts: [
      { status: "belegt", text: "Danach folgt die Abgasnachbehandlung mit Oxidationskatalysator und Partikelfilter. Mehr dazu im System „Abgasnachbehandlung“." }] }
  },
  sims: [{
    type: "range", title: "Ausprobieren: Motordrehzahl", min: 1000, max: 5200, step: 100, start: 1500, unit: "1/min",
    note: "Schiebe den Regler. Das Schema zeigt, was in diesem Bereich arbeitet. Die Grenzen sind Richtwerte und verschieben sich mit Temperatur und Höhe.",
    src: "ssp604", page: "14, 17",
    ranges: [
      { to: 2300, title: "Bis etwa 2300/min: nur der kleine Lader", status: "belegt",
        text: "Die Klappe N529 ist ganz geschlossen. Das gesamte Abgas strömt durch die Turbine des HD-Laders. Dessen verstellbare Leitschaufeln regeln den Ladedruck. Vorteil: Schon bei wenig Abgas baut sich schnell Druck auf, der Motor spricht gut an.",
        active: ["hpt", "hpc", "p-hp", "flap"],
        facts: [["Klappe N529", "ganz geschlossen"], ["Ladedruck geregelt durch", "VTG am HD-Lader"], ["Abgasweg", "komplett über die HD-Turbine"]] },
      { to: 3400, title: "Etwa 2300 bis 3400/min: beide Lader arbeiten zusammen", status: "belegt",
        text: "Die Klappe wird pneumatisch geregelt geöffnet und gibt einen Bypass am HD-Lader frei. Mehr Abgas erreicht den ND-Lader, beide arbeiten zweistufig zusammen. Die Leistung des ND-Laders steigt.",
        active: ["hpt", "hpc", "lpt", "lpc", "p-hp", "p-bypass", "flap"],
        facts: [["Klappe N529", "geregelt, teilweise offen"], ["Ladedruck geregelt durch", "Klappe (öffnet den HD-Bypass)"], ["Betrieb", "zweistufig"]] },
      { to: 99999, title: "Über etwa 3400/min: praktisch nur der ND-Lader", status: "belegt",
        text: "Klappe und HD-Bypass sind ganz offen. Der Motor läuft praktisch einstufig über den ND-Lader. Dessen Wastegate begrenzt jetzt den Ladedruck. Laut Heft spricht der Motor so bis 5200/min gut an.",
        active: ["lpt", "lpc", "wg", "p-bypass", "flap"],
        facts: [["Klappe N529", "ganz offen"], ["Ladedruck geregelt durch", "Wastegate am ND-Lader"], ["Betrieb", "einstufig über ND-Lader"]] }
    ]
  }],
  flows: [
    { title: "Der Weg des Abgases", src: "ssp604", page: "12–17", steps: [
      { status: "belegt", title: "Das Abgas verlässt den Motor", text: "Die heißen Abgase sammeln sich im Innen-V und strömen zum Turbinengehäuse des HD-Laders. Dort teilt ein Y-Abzweig den Weg: zur HD-Turbine, zum HD-Bypass oder zur Abgasrückführung.", active: ["eng", "p-hp"] },
      { status: "belegt", title: "Die HD-Turbine", text: "Bei niedriger Drehzahl geht alles Abgas durch die HD-Turbine. Die Leitschaufeln der VTG, verstellt über J724, bestimmen, wie stark das Abgas die Turbine trifft.", active: ["hpt", "p-hp"] },
      { status: "belegt", title: "Die Klappe entscheidet", text: "Die Klappe N529 öffnet nach und nach den HD-Bypass. Dann läuft ein Teil des Abgases um die HD-Turbine herum.", active: ["flap", "p-bypass"] },
      { status: "belegt", title: "Die ND-Turbine", text: "Sie liegt im Abgasstrom hinter dem HD-Lader. Bei hoher Drehzahl kommt fast das ganze Abgas hier an. Das Wastegate begrenzt den Ladedruck.", active: ["lpt", "wg", "p-hl"] },
      { status: "belegt", title: "Weiter zur Reinigung", text: "Nach den Turbinen geht das Abgas zur Abgasnachbehandlung: Oxidationskatalysator und Partikelfilter.", active: ["exh", "p-out"] }
    ] },
    { title: "Der Weg der Luft", src: "ssp604", page: "16", steps: [
      { status: "unsicher", title: "Luft wird angesaugt", text: "Frischluft tritt in das System ein.", active: ["air", "p-air1"] },
      { status: "unsicher", title: "Vorverdichten im ND-Verdichter", text: "Der ND-Verdichter verdichtet die Luft zuerst. Das folgt aus der Reihenschaltung, das Schaubild auf S. 16 sollte zur Kontrolle angesehen werden.", active: ["lpc", "p-air2"] },
      { status: "belegt", title: "Nachverdichten im HD-Verdichter", text: "Der HD-Verdichter verdichtet weiter. Parallel zu ihm liegt das selbsttätige Bypassventil, das bei Druckdifferenz öffnet.", active: ["hpc", "bypassv", "p-air3"] },
      { status: "unsicher", title: "Kühlen", text: "Der Ladeluftkühler kühlt die heiße, verdichtete Luft. Der Kühler ist im Schaubild mit E bezeichnet.", active: ["llk", "p-in"] },
      { status: "belegt", title: "Zum Motor", text: "Geregelt wird auf etwa 3,2 bar absolut. Gemessen wird mit G31 und G447.", active: ["eng"] }
    ] }
  ]
},

/* ====================== 8-Stufen-Automatik 0BK ====================== */
"getriebe-tiptronic": {
  title: "Die Schaltlogik der 8-Stufen-Automatik",
  src: "ssp457",
  intro: [
    { status: "belegt", text: "Das Getriebe hat acht Gänge, aber nur fünf Schaltelemente: zwei Bremsen (A, B) und drei Kupplungen (C, D, E). In jedem Gang sind genau drei davon geschlossen.", page: "26, 29–31" },
    { status: "belegt", text: "Zwischen zwei benachbarten Gängen wechselt immer nur ein Element: eines öffnet, eines schließt. Das siehst du, wenn du unten die Gänge durchschaltest. Die Wechsel sind aus der Tabelle des Hefts abgelesen.", page: "29–31" },
    { status: "belegt", text: "Hinweis zur Quelle: Das Heft beschreibt das Getriebe im Audi A8 (2010). Der A6 hat denselben Getriebecode 0BK.", page: "7, 21" }
  ],
  schema: {
    title: "Die fünf Schaltelemente (vereinfacht)",
    note: "Vereinfachte Darstellung der Schaltelemente als Kacheln, nicht die echte Bauform und Lage. Aktive Elemente sind in diesem Gang geschlossen.",
    viewBox: "0 0 360 130",
    shapes: [
      { t: "node", id: "A", label: ["Bremse", "A"], x: 6, y: 30, w: 62, h: 70, cls: "c-lp" },
      { t: "node", id: "B", label: ["Bremse", "B"], x: 76, y: 30, w: 62, h: 70, cls: "c-lp" },
      { t: "node", id: "C", label: ["Kupplung", "C"], x: 146, y: 30, w: 62, h: 70, cls: "c-hp" },
      { t: "node", id: "D", label: ["Kupplung", "D"], x: 216, y: 30, w: 62, h: 70, cls: "c-hp" },
      { t: "node", id: "E", label: ["Kupplung", "E"], x: 286, y: 30, w: 62, h: 70, cls: "c-hp" }
    ]
  },
  info: {
    A: { title: "Bremse A", page: "26–27, 43", parts: [{ status: "belegt", text: "Lamellenbremse, hydraulisch geschlossen, mit Rückstellfeder. Der Druck kommt über das Druckregelventil N215." }] },
    B: { title: "Bremse B", page: "27, 43", parts: [{ status: "belegt", text: "Lamellenbremse ohne Feder: Eine zweite Kolbenkammer (B2) stellt sie zurück. Sie wird im Schubbetrieb schlupfgeregelt. Druckregelventil N216." }] },
    C: { title: "Kupplung C", page: "27, 43", parts: [{ status: "belegt", text: "Lamellenkupplung mit dynamischem Druckausgleich (Ausgleichskammer). Druckregelventil N217." }] },
    D: { title: "Kupplung D", page: "27, 43", parts: [{ status: "belegt", text: "Lamellenkupplung mit dynamischem Druckausgleich. Druckregelventil N218." }] },
    E: { title: "Kupplung E", page: "27, 43", parts: [{ status: "belegt", text: "Lamellenkupplung mit dynamischem Druckausgleich. Druckregelventil N233." }] }
  },
  sims: [{
    type: "choice", title: "Ausprobieren: Gang wählen", note: "Wähle einen Gang. Das Schema zeigt, welche drei Elemente geschlossen sind.",
    src: "ssp457", page: "21, 29–31",
    options: [
      { label: "R", title: "Rückwärtsgang", text: "Geschlossen sind A, B und D.", active: ["A", "B", "D"], facts: [["Übersetzung", "3,32"], ["Geschlossen", "A, B, D"]] },
      { label: "1", title: "1. Gang", text: "Geschlossen sind A, B und C. Beim Hochschalten in den 2. Gang öffnet C und E schließt.", active: ["A", "B", "C"], facts: [["Übersetzung", "4,71"], ["Geschlossen", "A, B, C"], ["Wechsel zum 2. Gang", "C auf, E zu"]] },
      { label: "2", title: "2. Gang", text: "Geschlossen sind A, B und E. Beim Hochschalten in den 3. Gang öffnet A und C schließt.", active: ["A", "B", "E"], facts: [["Übersetzung", "3,14"], ["Geschlossen", "A, B, E"], ["Wechsel zum 3. Gang", "A auf, C zu"]] },
      { label: "3", title: "3. Gang", text: "Geschlossen sind B, C und E. Beim Hochschalten in den 4. Gang öffnet C und D schließt.", active: ["B", "C", "E"], facts: [["Übersetzung", "2,11"], ["Geschlossen", "B, C, E"], ["Wechsel zum 4. Gang", "C auf, D zu"]] },
      { label: "4", title: "4. Gang", text: "Geschlossen sind B, D und E. Beim Hochschalten in den 5. Gang öffnet E und C schließt.", active: ["B", "D", "E"], facts: [["Übersetzung", "1,67"], ["Geschlossen", "B, D, E"], ["Wechsel zum 5. Gang", "E auf, C zu"]] },
      { label: "5", title: "5. Gang", text: "Geschlossen sind B, C und D. Beim Hochschalten in den 6. Gang öffnet B und E schließt.", active: ["B", "C", "D"], facts: [["Übersetzung", "1,29"], ["Geschlossen", "B, C, D"], ["Wechsel zum 6. Gang", "B auf, E zu"]] },
      { label: "6", title: "6. Gang", text: "Geschlossen sind C, D und E. Die Übersetzung ist 1,00: Motor und Abtrieb drehen gleich schnell. Beim Hochschalten in den 7. Gang öffnet E und A schließt.", active: ["C", "D", "E"], facts: [["Übersetzung", "1,00"], ["Geschlossen", "C, D, E"], ["Wechsel zum 7. Gang", "E auf, A zu"]] },
      { label: "7", title: "7. Gang", text: "Geschlossen sind A, C und D. Beim Hochschalten in den 8. Gang öffnet C und E schließt.", active: ["A", "C", "D"], facts: [["Übersetzung", "0,84"], ["Geschlossen", "A, C, D"], ["Wechsel zum 8. Gang", "C auf, E zu"]] },
      { label: "8", title: "8. Gang", text: "Geschlossen sind A, D und E. Die Spreizung des gesamten Getriebes beträgt 7,03.", active: ["A", "D", "E"], facts: [["Übersetzung", "0,67"], ["Geschlossen", "A, D, E"], ["Spreizung gesamt", "7,03"]] }
    ]
  }],
  flows: []
},

/* ====================== quattro ====================== */
quattro: {
  title: "Wie quattro das Moment verteilt",
  src: "audidt",
  intro: [
    { status: "belegt", text: "quattro treibt alle vier Räder dauerhaft an. Ein rein mechanisches, selbstsperrendes Mittendifferenzial teilt das Moment normalerweise im Verhältnis 40 % vorn zu 60 % hinten.", page: "" },
    { status: "belegt", text: "Rutscht eine Achse, kann das Mittendifferenzial bis zu 70 % nach vorn oder bis zu 85 % nach hinten umlenken.", page: "" },
    { status: "belegt", text: "Mit dem optionalen Sportdifferenzial an der Hinterachse lässt sich zusätzlich Moment zwischen dem linken und rechten Hinterrad verschieben. Ob dein Auto es hat, ist Sonderausstattung.", src: "ssp476", page: "4–6, 16–17" }
  ],
  schema: {
    title: "Antriebsstrang von oben (vereinfacht)",
    note: "Vereinfachte Draufsicht, nicht maßstäblich. Sie zeigt nur, wo das Moment verteilt wird.",
    viewBox: "0 0 360 290",
    shapes: [
      { t: "path", id: "p1", d: "M180 52 V118", arrow: false }, { t: "path", id: "p2", d: "M180 162 V226", arrow: false },
      { t: "path", id: "p3", d: "M120 246 H96", arrow: false }, { t: "path", id: "p4", d: "M240 246 H264", arrow: false },
      { t: "node", id: "front", label: "Vorderachse", x: 120, y: 22, w: 120, h: 30, cls: "c-lp" },
      { t: "node", id: "center", label: ["Mittendifferenzial", "(mechanisch)"], x: 110, y: 118, w: 140, h: 44, cls: "c-val" },
      { t: "node", id: "rear", label: "Hinterachsdifferenzial", x: 120, y: 226, w: 120, h: 40, cls: "c-hp" },
      { t: "node", id: "rl", label: ["Hinterrad", "links"], x: 36, y: 226, w: 60, h: 40, cls: "c-air" },
      { t: "node", id: "rr", label: ["Hinterrad", "rechts"], x: 264, y: 226, w: 60, h: 40, cls: "c-air" }
    ]
  },
  info: {
    front: { title: "Vorderachse", parts: [{ status: "belegt", text: "Das Vorderachsdifferenzial sitzt vor der Vorderachse, die Kardanwelle ist mit einer Steckverbindung angeflanscht.", src: "ssp_a6", page: "24" }] },
    center: { title: "Mittendifferenzial", src: "audidt", page: "", parts: [{ status: "belegt", text: "Rein mechanisch und selbstsperrend. Normalverteilung 40 % vorn, 60 % hinten. Es kann bis zu 70 % nach vorn oder bis zu 85 % nach hinten verteilen." }] },
    rear: { title: "Hinterachsdifferenzial", src: "ssp_a6", page: "24", parts: [{ status: "belegt", text: "Standard ist das Differenzial 0BC. Optional gibt es den Hinterachsantrieb 0BF mit Sportdifferenzial für 3.0 TFSI und 3.0 TDI." }] },
    rl: { title: "Hinterrad links", parts: [{ status: "belegt", text: "Beim Sportdifferenzial gibt es pro Seite ein Überlagerungsgetriebe mit Lamellenkupplung. Es kann immer nur eine Seite gleichzeitig angesteuert werden.", src: "ssp476", page: "9, 14" }] },
    rr: { title: "Hinterrad rechts", parts: [{ status: "belegt", text: "Siehe linkes Hinterrad. Das Sportdifferenzial arbeitet zwischen 15 und 150 km/h und wird vom ESP übersteuert, wenn die Fahrt kritisch wird.", src: "ssp476", page: "5–6" }] }
  },
  sims: [
    { type: "choice", title: "Ausprobieren: Vorderachse und Hinterachse", note: "Wähle eine Situation. Die Balken zeigen den größtmöglichen Anteil am Antriebsmoment.", src: "audidt", page: "",
      options: [
        { label: "Normal", title: "Normalfahrt", text: "Das Moment geht dauerhaft an beide Achsen, mit Schwerpunkt hinten.", active: ["center", "front", "rear"], meters: [["Vorderachse", 40], ["Hinterachse", 60]] },
        { label: "Vorn rutscht", title: "Die Vorderachse hat wenig Grip", text: "Das Mittendifferenzial kann bis zu 85 % des Moments nach hinten umlenken. Der Rest bleibt vorn.", active: ["center", "rear"], meters: [["Vorderachse (mind.)", 15], ["Hinterachse (max.)", 85]] },
        { label: "Hinten rutscht", title: "Die Hinterachse hat wenig Grip", text: "Das Mittendifferenzial kann bis zu 70 % des Moments nach vorn umlenken.", active: ["center", "front"], meters: [["Vorderachse (max.)", 70], ["Hinterachse (mind.)", 30]] }
      ] },
    { type: "choice", title: "Ausprobieren: Sportdifferenzial (Sonderausstattung)", note: "Links und rechts an der Hinterachse. Beispielrechnung aus dem Audi-Heft.", src: "ssp476", page: "16–17",
      options: [
        { label: "Aus", title: "Wie ein normales Differenzial", text: "Ist das Sportdifferenzial nicht aktiv, verhält es sich wie ein klassischer Hinterachsantrieb: Das Moment teilt sich gleich auf beide Räder.", active: ["rear", "rl", "rr"], meters: [["Hinterrad links", 50], ["Hinterrad rechts", 50]] },
        { label: "Rechtskurve", title: "Rechtskurve, Sportdifferenzial greift ein", text: "Beispiel aus dem Heft: Etwa die Hälfte der Leistung läuft über die linke Kupplung, dabei gehen rund 2 % als Wärme verloren. Die andere Hälfte teilt sich wie üblich. Ergebnis: etwa 73 % an das äußere, 25 % an das innere Rad. Das Moment außen dreht das Auto in die Kurve und wirkt Untersteuern entgegen.", active: ["rear", "rl", "rr"], meters: [["Hinterrad links (außen)", 73], ["Hinterrad rechts (innen)", 25]] }
      ] }
  ],
  flows: []
}
};
