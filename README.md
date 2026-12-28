# Coreva Systems

The site at [corevasystems.com](https://www.corevasystems.com). Next.js (App Router), in Spanish and English.

```bash
npm install
npm run dev
```

## Where things are

- `src/app/[lang]`: the pages. `createPage` adds the language check and the metadata.
- `src/components/site`: everything you see. Each text has both languages side by side: `L("Servicios", "Services")`.
- `src/content/offers.js`: services, solutions and industries. Edit them here and every page updates.
- `src/content/navigation.js`: the menu.
- `src/app/site.css`: menus and animations.
- `src/dictionaries`: only the Terms and Privacy texts.

## Settings

| Variable | What it does |
| --- | --- |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Country code and number, digits only. Turns the contact buttons into WhatsApp. Without it they open an email. |
