# Product Dashboard - Lab 04

CSR, SSR and SSG rendering. Test in a production build, with the backend
running before the build (the SSG page calls the API during build).

## Run

1. Replace the backend `src/main.ts` with `backend-change/main.ts` (port 4000 + CORS), start PostgreSQL, then run the backend: `npm run start:dev`
2. Node.js 20.9 or newer, then:

```bash
npm install
npm run build
npm run start
```

Open http://localhost:3000/rendering

In the build route table, `○` means static (SSG) and `ƒ` means dynamic (SSR).
