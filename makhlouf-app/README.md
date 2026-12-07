# Makhlouf Rent a Car (application mobile)

Application React Native (Expo) de l'agence Makhlouf Rent a Car, Monastir. Même contenu que le site : catalogue avec filtres, estimation de prix, réservation par WhatsApp. Français, anglais, arabe.

Parcours : écran de démarrage (logo) → bienvenue (voiture plein écran) → application.
Onglets : Accueil · Véhicules · Réserver · Mes réservations · Contact. L'accueil contient les boutons vers toutes les pages (Livraison et À propos compris), des suggestions et les annonces.

## Réservation et paiement

Réserver → Paiement : carte Visa / Mastercard (validation Luhn, expiration, CVC) ou paiement à l'agence. Les réservations sont enregistrées sur le téléphone (Mes réservations).

**Le paiement est en mode démo : aucun argent n'est débité** (`DEMO_MODE` dans `src/payments.ts`). Carte de test : 4242 4242 4242 4242 (la carte 4000 0000 0000 0002 simule un refus). Pour de vrais paiements il faut un serveur et un fournisseur (Stripe ou une passerelle tunisienne : Konnect, Paymee, ClickToPay) : voir les explications en tête de `src/payments.ts`.

## Lancer

```bash
npm install
npx expo start      # scanner le QR code avec Expo Go
```

## Où modifier le contenu

- `src/data.ts` : voitures et tarifs (TND/jour), zones desservies, avis clients, annonces (`POSTS`).
- `src/translations.ts` : tous les textes FR / EN / AR.
- `src/theme.ts` : téléphone, adresse, liens Facebook / Maps / WhatsApp, `WELCOME_EVERY_LAUNCH` (écran de bienvenue à chaque lancement ou seulement au premier).
- Photos et descriptions des modèles : chargées depuis Wikipedia / Wikimedia Commons.

## Générer l'application

```bash
npm install -g eas-cli
eas build --platform android    # APK / AAB
eas build --platform ios
```
Identifiant des applications : `tn.makhlouf.rentacar` (modifiable dans `app.json`).
