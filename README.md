# Eileithyia Demo Stack

Two vibe-coded demo apps:

- `apps/web` - Next.js desktop clinician dashboard
- `apps/mobile` - React Native (Expo) postpartum patient app

## 1) Install

```bash
cd /Users/shreyanadagowda/eileithyia
npm install
```

## 2) Run doctor desktop app (Next.js)

```bash
npm run dev:web
```

Open `http://localhost:3000`

## 3) Run patient mobile app (React Native + Expo)

In a second terminal:

```bash
cd /Users/shreyanadagowda/eileithyia
npm run dev:mobile
```

Then:

- press `i` for iOS simulator (Mac)
- press `a` for Android emulator
- or scan QR in Expo Go

## Notes

- Both apps use the same pastel brand palette inspired by your slide.
- The web app serves your uploaded logo from a local file-backed API route.
- The mobile app references the same local logo path via `file://` URI for demo purposes.
