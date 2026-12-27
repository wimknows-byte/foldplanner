# 🚲🚆 FoldPlanner v1.2 — E-Folding Bike + Transit Hub Planner

**FoldPlanner** is een gratis, open-source Progressive Web App (PWA) voor pendelaars die een **(elektrische) plooifiets** combineren met het openbaar vervoer (**NL / FR / EN**).

- **Multimodaal (Transitous via Cloudflare Worker):** NMBS, MIVB-metro (incl. laatste ritten), De Lijn (tram/bus), TEC en internationale verbindingen.
- **Directe Belgische trein-data (iRail API):** Blijft parallel/als fallback draaien voor gedetailleerde spoornummers en vertragingen.
- **Keuzefilter voor plooifietsers:** Schakel met één tik tussen *Snelle lijnen (Trein/Metro/Tram)* en *+ Bus (De Lijn/MIVB/TEC)*.

## 🚀 Online zetten op GitHub Pages
1. Upload alle bestanden uit deze map (`index.html`, `styles.css`, `app.js`, `manifest.json`, `sw.js`, de 4 `.png`-iconen, `LICENSE` en `README.md`) rechtstreeks in de hoofdmap van je publieke GitHub-repository.
2. Ga naar **Settings → Pages** → *Branch:* `main` / `/ (root)` → **Save**.
3. Open de resulterende `https://<gebruikersnaam>.github.io/foldplanner/`-link op je telefoon (Android of iPhone).

## 🔗 Vooraf ingestelde Cloudflare Worker
- Worker URL: `https://autumn-water-6a68.wim-walraevens.workers.dev`
- Aanpasbaar of te testen via **Instellingen → Worker API** in de app.

## 📄 Licentie
Vrijgegeven onder de [MIT License](./LICENSE).
