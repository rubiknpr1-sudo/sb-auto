# SB-Auto — Auto Detailing Studio Website

> Business website for an auto detailing studio with online booking, service calculator, car wrap visualizer, and Telegram notifications.

**Live:** [sb-dtl.ru](https://sb-dtl.ru)

---

## Features

- **Service pages** — polishing, wrapping, chemical cleaning, soundproofing
- **Online booking form** — with Telegram notifications to the admin
- **Price calculator** — calculates service cost based on car type and selected services
- **Car wrap visualizer** — interactive 3D-like view of wrap options
- **Inline content editing** — admin can edit text directly on the page
- **SEO optimized** — sitemap, robots.txt, meta tags, structured data
- **PWA** — installable, fast loading

## Tech Stack

| Layer | Technologies |
|-------|-------------|
| Frontend | Next.js 14, React 18, TypeScript, Tailwind CSS |
| Backend | Laravel, PHP 8.3, REST API |
| Infrastructure | Nginx, PM2, Ubuntu, Let's Encrypt SSL |
| Integrations | Telegram Bot API (booking notifications) |

## Project Structure

```
sb-auto/
├── src/
│   ├── app/
│   │   ├── services/       # Service pages (wrapping, polishing, etc.)
│   │   ├── calculator/     # Price calculator
│   │   ├── visualizer/     # Car wrap visualizer
│   │   ├── contacts/
│   │   └── admin/          # Content admin panel
│   ├── components/         # UI components
│   └── data/               # Car database (make/model autocomplete)
└── public/
    └── uploads/services/   # Service images
```

---

*Built by [Rudolf Edemsky](https://github.com/rubiknpr1-sudo)*
