# Auto-Lern-App

Lern-Quiz zur Fahrzeugtechnik als installierbare Web-App (PWA). Erstes Fahrzeug: Audi A6 C7 (4G), 3.0 TDI Biturbo (CGQB), 8-Gang tiptronic.

- `index.html`: App (Stufenwahl, Konfigurator, Quiz, Abdeckungsliste)
- `data/<fahrzeug>.js`: Fahrzeugdaten, Systeme und Fragen mit Quelle und Status (belegt/unsicher)
- `sw.js`: Offline-Cache. Bei neuen Inhalten `VERSION` hochzählen.
