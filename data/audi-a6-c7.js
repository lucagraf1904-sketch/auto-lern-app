/* Fahrzeugdaten: Audi A6 C7 (Typ 4G)
   Struktur: ein Fahrzeug = vehicle-Objekt. Weitere Fahrzeuge als eigene Datei,
   die sich ebenfalls in window.VEHICLES einträgt.
   applies: {fuel:[...], gearbox:[...], engine:[...]} — fehlt ein Schlüssel, gilt es für alle Varianten.
   status: "belegt" = direkt aus der Quelle, "unsicher" = abgeleitet oder nicht wörtlich belegt. */
(window.VEHICLES = window.VEHICLES || []).push({
  id: "audi-a6-c7",
  brand: "Audi",
  name: "Audi A6 C7 (Typ 4G)",
  years: "ab 2011",
  sources: {
    ssp604: { title: "Audi Selbststudienprogramm 604: 3,0l-V6-TDI-Biturbo-Motor (franz. Ausgabe)", url: "https://www.vag-technique.fr/ext_files/ssp/audi/SSP_604_Moteur_Audi_V6_TDI_biturbo_de_3,0l.pdf" },
    gdv: { title: "dieversicherer.de, Typklasse HSN 0588 / TSN ATI", url: "https://www.dieversicherer.de/typklassen/versicherer/Audi_A6-hsn-0588-tsn-ATI" },
    angurten: { title: "angurten.de, A6 3.0 TDI 230 kW", url: "https://www.angurten.de/is/motoren/1235-A6/11919" },
    autodata: { title: "auto-data.net, A6 Avant 4G 3.0 BiTDI 313 PS quattro tiptronic", url: "https://www.auto-data.net/en/audi-a6-avant-4g-c7-3.0-bitdi-v6-313hp-quattro-tiptronic-19117" }
  },
  /* Konfigurator-Optionen */
  fuels: [
    { id: "diesel", label: "Diesel" },
    { id: "benzin", label: "Benzin" }
  ],
  engines: [
    { id: "CGQB", fuel: "diesel", label: "3.0 TDI Biturbo, 230 kW (CGQB)", src: "ssp604", status: "belegt" },
    { id: "diesel-andere", fuel: "diesel", label: "Anderer Diesel (noch ohne Inhalte)", status: "unsicher" },
    { id: "benzin-andere", fuel: "benzin", label: "Benziner (noch ohne Inhalte)", status: "unsicher" }
  ],
  gearboxes: [
    { id: "tiptronic8", label: "8-Gang tiptronic (Wandlerautomatik)", src: "angurten", status: "belegt" },
    { id: "stronic7", label: "7-Gang S tronic (Doppelkupplung)", status: "unsicher" },
    { id: "multitronic", label: "multitronic (stufenlos)", status: "unsicher" },
    { id: "manuell6", label: "6-Gang Schaltgetriebe", status: "unsicher" }
  ],
  /* Lucas Fahrzeug laut Schlüsselnummer */
  presets: [
    { id: "luca", label: "Mein Auto: 0588/ATI", fuel: "diesel", engine: "CGQB", gearbox: "tiptronic8",
      note: "A6 Avant/allroad 3.0 TDI quattro, 230 kW, 2967 cm³, Diesel, ab 2011 (Typklassenregister). 230 kW + 2967 cm³ passt nur zum Biturbo CGQB (SSP 604). Getriebe 8-Gang tiptronic laut angurten.de / auto-data.net." }
  ],
  /* Abdeckungsliste: alle Systeme, die abgedeckt werden sollen */
  systems: [
    { id: "aufladung", name: "Aufladung (Biturbo)", group: "Motor", applies: { engine: ["CGQB"] } },
    { id: "motormechanik", name: "Motormechanik", group: "Motor" },
    { id: "einspritzung-diesel", name: "Common-Rail-Einspritzung", group: "Motor", applies: { fuel: ["diesel"] } },
    { id: "einspritzung-benzin", name: "Benzin-Direkteinspritzung", group: "Motor", applies: { fuel: ["benzin"] } },
    { id: "zuendung", name: "Zündanlage", group: "Motor", applies: { fuel: ["benzin"] } },
    { id: "gluehanlage", name: "Vorglühanlage", group: "Motor", applies: { fuel: ["diesel"] } },
    { id: "agr", name: "Abgasrückführung", group: "Motor", applies: { fuel: ["diesel"] } },
    { id: "abgas-diesel", name: "Abgasnachbehandlung Diesel (Oxi-Kat, DPF)", group: "Motor", applies: { fuel: ["diesel"] } },
    { id: "abgas-benzin", name: "Abgasnachbehandlung Benzin (Kat, Lambda)", group: "Motor", applies: { fuel: ["benzin"] } },
    { id: "kuehlung", name: "Kühlung & Thermomanagement", group: "Motor" },
    { id: "schmierung", name: "Schmierung & Ölkreislauf", group: "Motor" },
    { id: "kraftstoff", name: "Kraftstoffversorgung", group: "Motor" },
    { id: "getriebe-tiptronic", name: "8-Gang tiptronic", group: "Antrieb", applies: { gearbox: ["tiptronic8"] } },
    { id: "getriebe-stronic", name: "S tronic (Doppelkupplung)", group: "Antrieb", applies: { gearbox: ["stronic7"] } },
    { id: "getriebe-multitronic", name: "multitronic", group: "Antrieb", applies: { gearbox: ["multitronic"] } },
    { id: "getriebe-manuell", name: "Schaltgetriebe & Kupplung", group: "Antrieb", applies: { gearbox: ["manuell6"] } },
    { id: "quattro", name: "quattro-Allradantrieb", group: "Antrieb" },
    { id: "bremse", name: "Bremsanlage, ABS, ESC", group: "Fahrwerk" },
    { id: "fahrwerk", name: "Fahrwerk & Federung", group: "Fahrwerk" },
    { id: "lenkung", name: "Lenkung", group: "Fahrwerk" },
    { id: "bordnetz", name: "Bordnetz, Batterie, Start-Stopp", group: "Elektrik" },
    { id: "licht", name: "Licht", group: "Elektrik" },
    { id: "klima", name: "Klimaanlage & Heizung", group: "Komfort" },
    { id: "infotainment", name: "MMI & Infotainment", group: "Komfort" },
    { id: "assistenz", name: "Fahrerassistenz", group: "Komfort" }
  ],
  /* Erklärtexte (Lektionen). Jede Frage verweist mit topic auf eine Lektion.
     Absätze mit status "unsicher" sind abgeleitet, nicht wörtlich in der Quelle. */
  topics: {
    "auf-aufbau": { title: "Aufbau der Biturbo-Aufladung", src: "ssp604", page: "2, 12–14", parts: [
      { status: "belegt", text: "Der CGQB hat zwei Turbolader, die in Reihe geschaltet sind (zweistufige Aufladung). Beide sitzen im Innen-V des Motors, also zwischen den Zylinderbänken." },
      { status: "belegt", text: "Der Hochdrucklader (HD) ist der kleinere. Er hat eine variable Turbinengeometrie (VTG): verstellbare Leitschaufeln vor dem Turbinenrad ändern, wie stark das Abgas auf die Turbine trifft. Verstellt werden sie von einem elektrischen Steller, angesteuert über J724. Der HD-Lader ist um 90° gedreht eingebaut und sitzt hinten am Motor oberhalb des Getriebes." },
      { status: "belegt", text: "Der Niederdrucklader (ND) hat eine feste Turbinengeometrie. Seinen Ladedruck begrenzt ein Wastegate: eine Klappe, die Abgas an der Turbine vorbeileitet. Das Wastegate wird über eine Unterdruckdose betätigt." },
      { status: "belegt", text: "Beide Verdichtergehäuse sind wassergekühlt. Kühlmittel und Öl kommen über Leitungen oder direkt aus dem Block. Lader und Steller lassen sich einzeln tauschen." }
    ]},
    "auf-phasen": { title: "Die drei Betriebsphasen", src: "ssp604", page: "14, 17", parts: [
      { status: "belegt", text: "Phase 1, bis ca. 2300/min: Die Turbinenumschaltklappe ist ganz geschlossen. Das gesamte Abgas strömt durch den kleinen HD-Lader. Der Ladedruck wird über dessen VTG geregelt. Vorteil: Schon bei wenig Abgas baut sich schnell Ladedruck auf, der Motor spricht gut an." },
      { status: "belegt", text: "Phase 2, ca. 2300 bis 3400/min: Die Klappe wird pneumatisch geregelt geöffnet und gibt einen Bypass am HD-Lader frei. Mehr Abgas erreicht direkt den ND-Lader, beide arbeiten zweistufig zusammen. Die Leistung des ND-Laders steigt." },
      { status: "belegt", text: "Phase 3, über ca. 3400/min: Klappe und HD-Bypass sind ganz offen. Der Motor läuft praktisch einstufig über den ND-Lader. Der Ladedruck wird jetzt über das Wastegate des ND-Laders begrenzt. Laut SSP spricht der Motor so bis 5200/min gut an." },
      { status: "belegt", text: "Die Umschaltdrehzahlen sind keine festen Werte. Sie verschieben sich mit Temperatur und Höhe, die Regelung gleicht das aus." }
    ]},
    "auf-regelung": { title: "Regelung, Ventile und Sensoren", src: "ssp604", page: "14–16, 20–21", parts: [
      { status: "belegt", text: "Geregelt wird auf etwa 3,2 bar absolut. Gemessen wird mit dem Ladedrucksensor G31 und einem zweiten Ladedrucksensor G447, dazu misst G42 die Ansauglufttemperatur." },
      { status: "belegt", text: "Aktoren: J724 steuert die VTG des HD-Laders. N529 ist für die Turbinenumschaltung zuständig; die Klappe selbst wird pneumatisch über Unterdruck betätigt. N75 ist im SSP als Ladedruckbegrenzung aufgeführt." },
      { status: "belegt", text: "Parallel zum HD-Verdichter liegt ein Verdichter-Bypassventil. Es arbeitet selbsttätig und federbelastet und öffnet, wenn zwischen HD- und ND-Verdichter eine Druckdifferenz entsteht. Es wird nicht elektrisch angesteuert." },
      { status: "belegt", text: "Fällt der Unterdruck an der Wastegate-Dose aus, regelt das System gegen die Feder in der Dose einen niedrigeren Ladedruck ein. Eine undichte Turbinenumschaltklappe führt laut SSP zu deutlichem Druckverlust am HD-Lader." }
    ]},
    "auf-wege": { title: "Luft- und Abgasweg", src: "ssp604", page: "13, 16, 22", parts: [
      { status: "belegt", text: "Am HD-Lader sitzt ein Turbinengehäusemodul mit Y-Abzweig. Es hat Flansche für den HD-Bypass, den Weg zum ND-Lader und die Abgasrückführung. Der Oxidationskatalysator sitzt motornah an der Spritzwandseite." },
      { status: "unsicher", text: "Ansaugseite nach dem Reihenprinzip: Luftfilter, dann ND-Verdichter (verdichtet vor), dann HD-Verdichter (verdichtet weiter), dann Ladeluftkühler, dann Saugrohr. Das folgt aus der Reihenschaltung; das Schaubild auf S. 16 sollte zur Kontrolle angesehen werden." },
      { status: "unsicher", text: "Abgasseite entsprechend umgekehrt: Abgas trifft zuerst auf die HD-Turbine, danach auf die ND-Turbine (bzw. über den Bypass direkt auf die ND-Turbine), danach Abgasnachbehandlung." }
    ]},
    "auf-daten": { title: "Motordaten CGQB", src: "ssp604", page: "6, 18", parts: [
      { status: "belegt", text: "V6-Diesel, 90° Zylinderwinkel, 2967 cm³, Bohrung 83 mm, Hub 91,4 mm, Verdichtung 16:1, Zündfolge 1-4-3-6-2-5." },
      { status: "belegt", text: "Leistung 230 kW (313 PS) bei 4250/min, Drehmoment 650 Nm zwischen 1500 und 2750/min. Motormanagement Bosch CRS 3.3, Common Rail mit bis zu 2000 bar, Piezo-Injektoren, Euro 5." },
      { status: "belegt", text: "Hinweis: auto-data.net nennt leicht andere Drehzahlbereiche (3900–4500/min, 1450–2800/min). Die App nutzt die Werte aus dem Audi-SSP." }
    ]},
    "auf-diagnose": { title: "Fehlersuche nach Drehzahlbereich", src: "ssp604", page: "14, 17", parts: [
      { status: "belegt", text: "Grundlage: Unten (bis ca. 2300/min) arbeitet nur der HD-Lader mit VTG bei geschlossener Umschaltklappe. Oben (über ca. 3400/min) arbeitet der ND-Lader, begrenzt über sein Wastegate." },
      { status: "unsicher", text: "Daraus abgeleitet: Fehlt Leistung nur unten, sind HD-Lader, VTG-Steller (J724) oder eine undichte Umschaltklappe naheliegend. Fehlt Leistung nur oben, eher ND-Lader oder Wastegate. Ein geschlossen klemmendes Wastegate würde oben eher zu viel Ladedruck erzeugen. Das ist eine Plausibilitätsregel, kein Prüfplan aus dem Werkstatthandbuch." }
    ]}
  },
  /* Fragen. level: 1 Einsteiger, 2 Fortgeschritten, 3 Profi
     type: mc (Auswahl), order (Reihenfolge), match (Zuordnen), number (Zahl mit Toleranz) */
  questions: [
    { id: "auf-01", topic: "auf-aufbau", system: "aufladung", level: 1, type: "mc", kind: "Bauteil",
      q: "Wie ist die Aufladung beim 3.0 TDI Biturbo (CGQB) aufgebaut?",
      options: ["Zwei Turbolader in Reihe (zweistufig)", "Zwei gleiche Turbolader parallel, je einer pro Zylinderbank", "Ein Turbolader plus elektrischer Verdichter", "Ein Kompressor plus ein Turbolader"],
      answer: 0, explain: "Zwei Turbolader sind hintereinander geschaltet: ein Hochdruck- und ein Niederdrucklader.", src: "ssp604", page: "12", status: "belegt" },
    { id: "auf-02", topic: "auf-aufbau", system: "aufladung", level: 1, type: "mc", kind: "Bauteil",
      q: "Wo sitzen die beiden Turbolader?",
      options: ["Im Innen-V des Motors", "Seitlich an jeder Zylinderbank", "Unter dem Motor am Unterboden", "Vor dem Kühler"],
      answer: 0, explain: "Beide Lader liegen im Innen-V zwischen den Zylinderbänken.", src: "ssp604", page: "2, 12", status: "belegt" },
    { id: "auf-03", topic: "auf-phasen", system: "aufladung", level: 1, type: "mc", kind: "Ursache-Wirkung",
      q: "Warum arbeitet bei niedriger Drehzahl nur der kleinere Hochdrucklader?",
      options: ["Weil er schon bei wenig Abgas schnell Ladedruck aufbaut (gutes Ansprechen)", "Weil der Niederdrucklader im Leerlauf abgeschaltet sein muss, um Öl zu sparen", "Weil der Hochdrucklader mehr Höchstleistung liefert", "Weil der Abgasgegendruck sonst zu niedrig wäre"],
      answer: 0, explain: "Bis ca. 2300/min strömt das gesamte Abgas durch den kleineren HD-Lader. Das bringt schnelles Ansprechen.", src: "ssp604", page: "17", status: "belegt" },
    { id: "auf-04", topic: "auf-daten", system: "aufladung", level: 1, type: "number", kind: "Zahlen",
      q: "Welche Leistung hat der CGQB (in kW)?", answer: 230, tol: 0, unit: "kW",
      explain: "230 kW (313 PS).", src: "ssp604", page: "6", status: "belegt" },
    { id: "auf-05", topic: "auf-daten", system: "aufladung", level: 1, type: "number", kind: "Zahlen",
      q: "Welches maximale Drehmoment hat der CGQB (in Nm)?", answer: 650, tol: 0, unit: "Nm",
      explain: "650 Nm, laut SSP zwischen 1500 und 2750/min.", src: "ssp604", page: "6", status: "belegt" },
    { id: "auf-06", topic: "auf-aufbau", system: "aufladung", level: 2, type: "mc", kind: "Bauteil",
      q: "Welcher der beiden Lader hat eine variable Turbinengeometrie (VTG)?",
      options: ["Der Hochdrucklader", "Der Niederdrucklader", "Beide", "Keiner, beide haben Wastegates"],
      answer: 0, explain: "Der HD-Lader hat VTG mit elektrischem Steller, der ND-Lader feste Geometrie mit Wastegate.", src: "ssp604", page: "12, 14", status: "belegt" },
    { id: "auf-07", topic: "auf-regelung", system: "aufladung", level: 2, type: "mc", kind: "Bauteil",
      q: "Wie wird der Ladedruck im oberen Drehzahlbereich begrenzt?",
      options: ["Über das Wastegate des Niederdruckladers (Unterdruckdose)", "Über die VTG des Hochdruckladers", "Über die Drosselklappe", "Über das Schubumluftventil"],
      answer: 0, explain: "Ab ca. 3400/min regelt das Wastegate des ND-Laders, betätigt über eine Unterdruckdose.", src: "ssp604", page: "14, 17", status: "belegt" },
    { id: "auf-08", topic: "auf-phasen", system: "aufladung", level: 2, type: "order", kind: "Reihenfolge",
      q: "Ordne die Betriebsphasen der Aufladung von niedriger zu hoher Drehzahl.",
      items: ["Turbinenumschaltklappe geschlossen, Regelung über VTG des HD-Laders", "Klappe wird geregelt geöffnet, beide Lader arbeiten zweistufig", "Klappe und HD-Bypass ganz offen, Regelung über Wastegate des ND-Laders"],
      explain: "Bis ca. 2300/min einstufig über HD-Lader, 2300 bis 3400/min zweistufig, darüber praktisch einstufig über den ND-Lader.", src: "ssp604", page: "17", status: "belegt" },
    { id: "auf-09", topic: "auf-regelung", system: "aufladung", level: 2, type: "number", kind: "Zahlen",
      q: "Auf welchen Ladedruck (absolut, in bar) wird ungefähr geregelt?", answer: 3.2, tol: 0.1, unit: "bar abs.",
      explain: "Rund 3,2 bar absolut.", src: "ssp604", page: "14, 16", status: "belegt" },
    { id: "auf-10", topic: "auf-regelung", system: "aufladung", level: 2, type: "mc", kind: "Ursache-Wirkung",
      q: "Was bewirkt eine Undichtigkeit am Sitz der Turbinenumschaltklappe?",
      options: ["Deutlichen Druckverlust am Hochdrucklader", "Überladung im oberen Drehzahlbereich", "Höheren Raildruck", "Keine Auswirkung, die Klappe ist nur eine Geräuschdämpfung"],
      answer: 0, explain: "Das SSP nennt ausdrücklich einen erheblichen Druckverlust am HD-Lader.", src: "ssp604", page: "17", status: "belegt" },
    { id: "auf-11", topic: "auf-regelung", system: "aufladung", level: 2, type: "mc", kind: "Bauteil",
      q: "Wie arbeitet das Verdichter-Bypassventil parallel zum HD-Verdichter?",
      options: ["Selbsttätig, federbelastet, es öffnet bei Druckdifferenz zwischen HD- und ND-Verdichter", "Elektrisch vom Motorsteuergerät angesteuert", "Hydraulisch über den Öldruck", "Es öffnet nur im Schubbetrieb über Unterdruck"],
      answer: 0, explain: "Das Ventil ist selbstregelnd und federbelastet.", src: "ssp604", page: "15", status: "belegt" },
    { id: "auf-12", topic: "auf-phasen", system: "aufladung", level: 2, type: "mc", kind: "Ursache-Wirkung",
      q: "Warum sind die Umschaltdrehzahlen nicht fest?",
      options: ["Sie verschieben sich mit Temperatur und Höhe, die Regelung gleicht das aus", "Sie hängen vom gewählten Gang ab", "Sie werden vom Fahrer über Drive Select gewählt", "Sie ändern sich mit dem Kilometerstand"],
      answer: 0, explain: "Laut SSP verschieben Temperatur und Höhe die Schwellen.", src: "ssp604", page: "17", status: "belegt" },
    { id: "auf-13", topic: "auf-aufbau", system: "aufladung", level: 2, type: "mc", kind: "Bauteil",
      q: "Wie werden die Verdichtergehäuse der Lader gekühlt?",
      options: ["Wassergekühlt (Kühlmittel)", "Nur durch Fahrtwind", "Über Öl allein", "Gar nicht"],
      answer: 0, explain: "Beide Verdichtergehäuse sind wassergekühlt.", src: "ssp604", page: "13", status: "belegt" },
    { id: "auf-14", topic: "auf-phasen", system: "aufladung", level: 3, type: "number", kind: "Zahlen",
      q: "Bis zu welcher Drehzahl (ca., in 1/min) ist die Turbinenumschaltklappe ganz geschlossen?", answer: 2300, tol: 100, unit: "1/min",
      explain: "Bis etwa 2300/min.", src: "ssp604", page: "17", status: "belegt" },
    { id: "auf-15", topic: "auf-phasen", system: "aufladung", level: 3, type: "number", kind: "Zahlen",
      q: "Ab welcher Drehzahl (ca., in 1/min) übernimmt das Wastegate des ND-Laders die Regelung?", answer: 3400, tol: 100, unit: "1/min",
      explain: "Ab etwa 3400/min.", src: "ssp604", page: "14, 17", status: "belegt" },
    { id: "auf-16", topic: "auf-regelung", system: "aufladung", level: 3, type: "match", kind: "Bauteil zuordnen",
      q: "Ordne die Kennzeichnung der Funktion zu.",
      pairs: [["G31", "Ladedrucksensor"], ["J724", "Steuergerät Turbolader 1 (VTG am HD-Lader)"], ["N529", "Turbinenumschaltung"], ["N75", "Ladedruckbegrenzung"], ["G42", "Ansauglufttemperatur"]],
      explain: "Bezeichnungen laut Übersicht Sensoren/Aktoren im SSP.", src: "ssp604", page: "14, 16, 20, 21", status: "belegt" },
    { id: "auf-17", topic: "auf-regelung", system: "aufladung", level: 3, type: "mc", kind: "Fehlersuche",
      q: "Die Unterdruckversorgung der Wastegate-Dose fällt aus. Was passiert laut SSP?",
      options: ["Das System regelt gegen die Feder der Dose einen niedrigeren Ladedruck", "Der Ladedruck steigt unbegrenzt", "Der Motor geht sofort aus", "Der HD-Lader übernimmt die Regelung bis Höchstdrehzahl ohne Einschränkung"],
      answer: 0, explain: "Ohne Unterdruck wird gegen die Federkraft ein geringerer Ladedruck eingeregelt.", src: "ssp604", page: "14", status: "belegt" },
    { id: "auf-18", topic: "auf-aufbau", system: "aufladung", level: 3, type: "mc", kind: "Bauteil",
      q: "Wie ist der Hochdrucklader eingebaut?",
      options: ["Um 90° gedreht, hinten am Motor oberhalb des Getriebes", "Vorne am Motor neben dem Ölfilter", "Unter dem Ansaugkrümmer quer liegend", "Am Unterboden hinter dem Getriebe"],
      answer: 0, explain: "Der HD-Lader sitzt um 90° gedreht hinter dem Motor über dem Getriebe.", src: "ssp604", page: "12, 14", status: "belegt" },
    { id: "auf-19", topic: "auf-diagnose", system: "aufladung", level: 3, type: "mc", kind: "Fehlersuche",
      q: "Kunde: unten herum träge, ab mittlerer Drehzahl normale Leistung. Welche Ursache passt am ehesten?",
      options: ["Undichte Turbinenumschaltklappe oder Fehler an der VTG des HD-Laders", "Wastegate des ND-Laders klemmt geschlossen", "Niederdrucklader defekt", "Ladeluftkühler außen verschmutzt"],
      answer: 0, explain: "Unten arbeitet nur der HD-Lader (VTG, Klappe zu). Ein Fehler dort trifft genau diesen Bereich. Eine geschlossen klemmende Wastegate würde eher oben überladen. Diese Diagnose ist aus der Funktionsbeschreibung abgeleitet, nicht wörtlich im SSP.", src: "ssp604", page: "14, 17", status: "unsicher" },
    { id: "auf-20", topic: "auf-wege", system: "aufladung", level: 3, type: "order", kind: "Reihenfolge",
      q: "Ordne den Weg der Ansaugluft im zweistufigen Betrieb.",
      items: ["Luftfilter", "Verdichter Niederdrucklader", "Verdichter Hochdrucklader", "Ladeluftkühler", "Saugrohr / Zylinder"],
      explain: "In Reihe geschaltete Lader: erst ND-Verdichter, dann HD-Verdichter, dann Ladeluftkühler. Abgeleitet aus dem Reihenprinzip; Schaubild S. 16 zur Kontrolle prüfen.", src: "ssp604", page: "16", status: "unsicher" }
  ]
});
