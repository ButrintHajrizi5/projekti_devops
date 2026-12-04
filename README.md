# Projekti DevOps

Web aplikacion i thjeshtë i ndërtuar me **Node.js**, **Express** dhe **TypeScript**.

## Routes

| Route     | Përshkrimi                                              |
|-----------|---------------------------------------------------------|
| `/`       | Faqja kryesore (home), shfaq një mesazh mirëseardhjeje. |
| `/health` | Kthen statusin e aplikacionit në JSON.                  |

Shembull përgjigjeje nga `/health`:

```json
{ "status": "ok", "uptimeSeconds": 12, "startedAt": "...", "timestamp": "..." }
```

## Si ta nisësh lokalisht

```bash
npm install
npm run dev      # zhvillim, rinis vetë kur ndryshon kodi
# ose
npm run build
npm start
```

Aplikacioni hapet në http://localhost:3000 (porti ndryshohet me variablën `PORT`).
