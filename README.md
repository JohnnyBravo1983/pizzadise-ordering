# 🍕 PizzaDise Web App

En enkel webapplikasjon utviklet som del av et skoleprosjekt.  
Appen er satt opp med **Webpack 5**, **Babel** og **Firebase**.  
Frontend-koden ligger i `config/src/`.

---

## 🚀 Kom i gang

### Installer avhengigheter
```bash
npm install
```

### Start utviklingsserver
```bash
npm run webpack-dev
```
Serveren kjører på http://localhost:9000

### Bygg for produksjon
```bash
npm run webpack
```
Output legges i `dist/`.

---

## 📂 Struktur
```
.
├─ config/
│  └─ src/
│     ├─ index.html
│     ├─ index.js
│     └─ style.css
├─ package.json
├─ webpack.config.js
└─ dist/   # generert ved build
```

---

## ⚙️ Teknologier
- **Webpack 5** – bundling
- **Babel** – transpiling
- **Firebase** – backend/cloud (placeholder i `index.js`)
- **ESLint** – kodekvalitet
- **MiniCssExtractPlugin** – håndtering av CSS
- **CleanWebpackPlugin** – rydder `dist/`

---

## 👨‍💻 Forfattere
- Kristian Holte Thue  
- Johnny Strømø  
- Gruppe 3, APP200V (2024)
