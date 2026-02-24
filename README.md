# De Romantische Bode - Deployment Gids

Dit project is een full-stack Node.js applicatie met een React frontend en een Express backend.

## Lokale Installatie & Testen

1. Pak het ZIP-bestand uit.
2. Open een terminal in de projectmap.
3. Installeer de afhankelijkheden:
   ```bash
   npm install
   ```
4. Start de applicatie in ontwikkelmodus:
   ```bash
   npm run dev
   ```

## Online Zetten op je Eigen Domein

Om deze website op je eigen domein te draaien, heb je een server nodig die **Node.js** ondersteunt (zoals een VPS, Heroku, DigitalOcean, of een gespecialiseerde Node.js host).

### Stappen voor Hosting:

1. **Bestanden Uploaden:** Upload alle bestanden naar je server (behalve `node_modules`).
2. **Builden:** Voer het build-commando uit om de geoptimaliseerde frontend te genereren:
   ```bash
   npm run build
   ```
3. **Starten:** Start de server:
   ```bash
   npm start
   ```
   *Tip: Gebruik een process manager zoals **PM2** om de server in de achtergrond te laten draaien.*

### Belangrijke Bestanden:
- `server.ts`: De backend server die de API en de website aanstuurt.
- `data/articles.json`: Hier worden alle artikelen opgeslagen. Zorg dat de server schrijfrechten heeft op deze map.
- `dist/`: Deze map bevat de statische frontend bestanden na het builden.

## Omgevingsvariabelen
Als je de AI Liefdesassistent wilt gebruiken, zorg dan dat je een `GEMINI_API_KEY` instelt in je serveromgeving of in een `.env` bestand.
