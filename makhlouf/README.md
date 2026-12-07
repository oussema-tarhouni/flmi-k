# Makhlouf Rent a Car

Site vitrine de l'agence Makhlouf Rent a Car (N° 14, Complexe Ribat, Monastir) : catalogue de voitures avec filtres, estimation de prix, réservation par WhatsApp. Disponible en français, anglais et arabe (RTL).

## Stack

Angular 19 (composants standalone, signals), routage par hash.

## Lancer le projet

```bash
npm install
npm start        # http://localhost:4200
npm run build    # sortie dans dist/
```

## Où modifier le contenu

- `src/app/core.ts` : liste des voitures et tarifs (`CARS`), zones desservies (`LOCS`), traductions.
- `src/app/media.ts` : voitures du diaporama d'accueil et avis clients.
- Photos et descriptions des modèles : chargées depuis Wikipedia / Wikimedia Commons.
