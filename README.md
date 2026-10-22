# Elpris-app

En app, der viser de aktuelle danske elpriser time for time. Lavet som hovedforløbsopgave på webudvikleruddannelsen på Techcollege Aalborg. Bedømt til 10.

## Hvad kan appen

- **Lige nu:** Viser elprisen for den time, du er i, pr. kWh
- **Oversigt:** Viser den laveste og højeste pris de næste 8 timer og alle dagens priser time for time
- **Historik:** Vælg en dato og se priserne for den dag
- **Indstillinger:** Side med design til moms, prisalarm og valg af region
- **PWA:** Appen kan installeres på telefonen

## Teknologi

- React og React Router
- JavaScript
- SCSS Modules
- Vite og vite-plugin-pwa
- Elpriser hentes fra [elprisenligenu.dk](https://www.elprisenligenu.dk) via deres API

## Sådan virker det

Data hentes i et custom hook, `useElpriser`, som laver et kald til API'et ud fra den valgte dato. Priserne bliver sendt videre til siderne, som filtrerer dem efter time.

## Kør projektet lokalt

```bash
cd Elprisen
npm install
npm run dev
```

## Lavet af

Oliver Bredmose · [bredmosewebdesign.dk](https://bredmosewebdesign.dk)
