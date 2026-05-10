# ⚔️ Shadow Rise — Daily Quest Tracker

> Werde stärker. Jeden Tag. Solo Leveling inspirierter Fitness-Quest-Tracker.

Ein progressiver Web-App (PWA) Fitness-Tracker im Solo Leveling Stil. Täglich Quests erfüllen, XP sammeln, Rang aufsteigen — oder sterben und Strafe kassieren.

---

## 🚀 Deployment auf Vercel (kostenlos, 5 Minuten)

### Schritt 1 — GitHub Repository erstellen
1. Geh auf [github.com](https://github.com) und melde dich an (oder registriere dich)
2. Klicke oben rechts auf **+** → **New repository**
3. Name: `shadow-rise` → **Create repository**
4. Lade alle Dateien dieses Projekts hoch (drag & drop ins Browser-Fenster)
5. Klicke **Commit changes**

### Schritt 2 — Vercel Deployment
1. Geh auf [vercel.com](https://vercel.com) → **Sign up with GitHub**
2. Klicke **Add New Project** → Wähle dein `shadow-rise` Repository
3. Framework: **Vite** wird automatisch erkannt
4. Klicke **Deploy** — fertig! ✅

Nach ca. 1 Minute bekommst du eine URL wie:
```
https://shadow-rise.vercel.app
```

Diese URL kannst du mit jedem teilen!

---

## 📱 Als App installieren (PWA)

### Android
1. Öffne die URL in **Chrome**
2. Tippe auf die 3 Punkte oben rechts
3. **"Zum Startbildschirm hinzufügen"**
4. Fertig — sieht aus wie eine echte App!

### iPhone
1. Öffne die URL in **Safari** (nicht Chrome!)
2. Tippe auf das **Teilen-Symbol** (Quadrat mit Pfeil)
3. **"Zum Home-Bildschirm"**
4. Fertig!

---

## 🛠️ Lokale Entwicklung

```bash
# Abhängigkeiten installieren
npm install

# Entwicklungsserver starten
npm run dev

# Für Produktion bauen
npm run build

# Vorschau des Builds
npm run preview
```

---

## ✨ Features

- **⚔️ Tägliche Quests** — Zähler (Liegestütze, Klimmzüge) & Timer (Laufen, Plank)
- **💀 Tod-System** — Unerfüllte Quests = XP & HP Verlust am nächsten Tag
- **🏅 Rang-System** — E → D → C → B → A → S → SS → SSS mit echten XP-Anforderungen
- **⚡ Skill-Baum** — 21 freischaltbare Skills (Muscle Up, Dragon Flag, Human Flag, ...)
- **🔥 Streak-Tracking** — Tagesserien für Motivation
- **📊 Verlaufskalender** — 30 Tage Fortschritt auf einen Blick
- **💾 Offline-fähig** — PWA mit lokalem Speicher, kein Login nötig
- **📱 Mobile-first** — Optimiert für Smartphones

---

## 📁 Projektstruktur

```
shadow-rise/
├── index.html
├── vite.config.js
├── package.json
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    ├── hooks/
    │   └── useStore.js
    ├── utils/
    │   └── gameData.js
    └── components/
        ├── UI.jsx
        ├── QuestCards.jsx
        ├── DeathScreen.jsx
        ├── RankScreen.jsx
        ├── SkillsScreen.jsx
        └── AddQuestModal.jsx
```

---

## 🎮 Rang-System XP Anforderungen

| Rang | XP benötigt | Titel |
|------|-------------|-------|
| E    | 0           | Gewöhnlicher Mensch |
| D    | 600         | Anfänger Jäger |
| C    | 1.500       | Bronzener Krieger |
| B    | 3.000       | Silberner Ritter |
| A    | 5.500       | Goldener Kämpfer |
| S    | 9.000       | Nationaler Rang Jäger |
| SS   | 14.000      | Legendärer Jäger |
| SSS  | 22.000      | Der Schatten-Monarch |

---

Made with ⚔️ — Shadow Rise
