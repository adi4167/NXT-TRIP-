# NXT TRIP Website

Responsive React + Vite application for NXT TRIP. Includes seven routes, reusable components, interactive ecosystem flywheel, destination preview modals, client-side validated demo forms, responsive navigation, dynamic document titles and scroll-to-top on route changes.

## Requirements
- Node.js 18.18+ (Node 20 LTS recommended)
- npm

## Run locally
```bash
npm install
npm run dev
```
Open the local URL printed by Vite (normally http://localhost:5173).

## Production build
```bash
npm run build
npm run preview
```

## Deploy to Vercel
1. Extract this project and push the folder to a GitHub repository.
2. In Vercel, select **Add New → Project** and import that repository.
3. Framework preset: **Vite**. Build command: `npm run build`. Output directory: `dist`.
4. Deploy. Vercel will serve the SPA routes using the included `vercel.json` rewrite.
5. Add your custom domain under Project → Settings → Domains and follow the DNS instructions from Vercel.

## Before publishing
- Replace `hello@nxttrip.example`, `+91 XXXXX XXXXX`, and placeholder social links with verified official channels.
- Review destination images, descriptions, attraction details and usage rights.
- Forms currently validate in the browser and show an honest demo confirmation. They do **not** transmit or save data. Connect a secure backend/API (and privacy notice/consent as appropriate) before collecting real enquiries.
- Add partner verification, booking availability, payment, cancellation, safety and emergency workflows before enabling transactions.
- Confirm actual services, internship terms, role descriptions and any commercial claims before publishing.
- Add analytics and a production privacy/cookie policy if required.

## Routes
`/` · `/about` · `/businesses` · `/destinations` · `/partner` · `/community` · `/contact`
