# Tempokalkulator

En enkel tempokalkulator for løping, laget for å installeres på mobilen.

- **Mål → tempo:** Velg distanse og måltid, og se hvilket tempo (min/km) du må holde. Eksempel: 5 km på 30 min gir 6:00 /km.
- **Tempo → tid:** Skriv inn tempo, og se sluttiden på distansen.
- **Tredemølle:** hvilken hastighet (km/t) mølla skal stå på for tempoet ditt.
- **Prognose:** hva du kan klare på andre distanser, ut fra en tid du har løpt (Riegels formel).
- Passeringstider for hver km, eller hver 5. km på lange løp.
- Hver distanse husker sin egen tid. En ny distanse starter med samme tempo som du hadde.
- Husker det du sist skrev inn, og virker uten nett når den er installert.

## Installere på Android

1. Åpne nettsiden i Chrome på telefonen.
2. Trykk på menyen (⋮) og velg **Installer app** eller **Legg til på startsiden**.

## Filer

- `index.html`: siden, utregningene og oppførselen, i én fil så de aldri kommer i utakt.
- `manifest.json` og `icons/`: gjør at den kan installeres som en app.
- `sw.js`: lagrer appen på telefonen så den virker uten nett. Den henter alltid nyeste versjon når telefonen har nett.
