# TBBDO: তাকিয়া বাজার রক্তদান সংগঠন

Live demo: https://sharif02.github.io/TBBDO/

React + Tailwind CSS + Motion (animation). Ekhon shudhu frontend, backend pore `server` folder e boshbe.

## Chalu kora

```bash
cd client
npm install
npm run dev
```

Browser e http://localhost:5180 open korun. Final build: `npm run build`.

## Nijer tothyo boshano

| Ki bodlaben | Kothay |
| --- | --- |
| Shongothoner name, phone, email, Facebook, menu | `client/src/data/site.js` |
| Slider er lekha o chobi | `client/src/data/slides.js` |
| Amader kaj | `client/src/data/works.js` |
| Team er member | `client/src/data/team.js` |
| Onudan: bKash, Nagad, bank er number | `client/src/data/donation.js` (ashol number diye `isSample: false` korben) |
| Koto din por abar rokto deya jabe (ekhon 120) | `client/src/utils/donor.js` |
| Rong | `client/src/index.css` er `@theme` |

Chobi `client/public/images` folder e rakhun, tarpor data file e `/images/nam.webp` likhun.

**Mone rakhben:** donor, team er nam-chobi ar phone number shob ekhon namuna. Live korar age bodlate hobe.

## Backend connect kora

Ekhon donor data demo theke ashe, ar notun registration oi browser er localStorage e thake.
Shob data shudhu `client/src/services/donorApi.js` diye jay. Backend e ei duita route lagbe:

| Route | Kaj |
| --- | --- |
| `GET /api/donors` | Shob donor er array |
| `POST /api/donors` | Notun donor (`multipart/form-data`, `photo` ekta file). Notun donor ferot dibe |

Donor er field:

| Field | Type |
| --- | --- |
| `name` | String |
| `photo` | String (URL) ba null |
| `bloodGroup` | A+, A-, B+, B-, AB+, AB-, O+, O- |
| `phone` | String, 01XXXXXXXXX |
| `lastDonation` | `YYYY-MM-DD` ba null |
| `donationCount` | Number |

`multipart/form-data` te shob value string hoye ashe, ar `lastDonation` khali thakle `""` ashe.
Error hole `{ "message": "..." }` pathale form e oi lekha ta dekhabe.

Tarpor `client/.env.example` copy kore `client/.env` banan, `VITE_API_URL=/api` likhun.
Development e `/api` jay `http://localhost:5000` e (`client/vite.config.js`).

## Demo update kora

`main` branch e push korlei `.github/workflows/deploy.yml` site ta build kore GitHub Pages e diye dey.
Ekbar repository r **Settings > Pages > Source** e **GitHub Actions** select kora thakte hobe.
