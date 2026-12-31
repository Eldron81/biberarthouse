# biberart.house

Quelltext der Webseite, statisch gebaut mit [Astro](https://astro.build).

- `src/data/haus.ts`: alle Angaben, Links und Entfernungen an einer Stelle
- `src/pages/`: eine Datei je Seite
- `src/assets/fotos/`: Originalfotos, werden beim Bauen verkleinert

```
npm ci
npm run dev            # lokale Vorschau
npm run build:muster   # Muster für den Unterordner /dev/neu
npm run build          # Fassung für die Hauptadresse
```

`muster = true` in `haus.ts` zeigt den Hinweis oben und sperrt Suchmaschinen.
Der Zweig `auslieferung` enthält nur das gebaute Muster.

Dieses Repo ist öffentlich: keine Zugangsdaten, Gastdaten oder Sicherungen.
