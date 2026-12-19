# Forma — 3D Portfolio Generator

A modern, responsive portfolio builder with a live preview and an animated Three.js hero scene. Add your profile, projects, skills and visual preferences, then export a standalone HTML portfolio that can be hosted on GitHub Pages, Netlify, Vercel or any static web host.

![Forma preview](https://placehold.co/1200x650/0b0d16/b5a0fa?text=Forma+%E2%80%94+3D+Portfolio+Generator)

## Features

- **Interactive 3D scene:** A rotating, animated abstract object rendered with Three.js.
- **Live portfolio preview:** Changes appear in the preview as you edit.
- **Profile editor:** Update your name, role, location, email, introduction and skills.
- **Project manager:** Add, edit and remove portfolio projects.
- **Visual themes:** Cosmic, Monochrome and Ocean themes.
- **Accent colours:** Choose from six accent colours.
- **Local saving:** Save and restore your work using browser local storage.
- **Standalone export:** Download a self-contained `my-portfolio.html` file to host anywhere.
- **Responsive interface:** Works on desktop, tablet and mobile screens.
- **No API keys or backend required.**

## Tech stack

- React 18
- Vite 6
- Three.js
- Lucide React
- CSS (responsive layout and motion)

## Requirements

- Node.js 18.18+ (Node.js 20 LTS recommended)
- npm 9+
- A modern browser with WebGL support for the 3D scene

Check your installed versions:

```bash
node --version
npm --version
```

## Run locally

1. Clone this repository:

   ```bash
   git clone https://github.com/YOUR_USERNAME/3d-portfolio-generator.git
   ```

2. Enter the project folder:

   ```bash
   cd 3d-portfolio-generator
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL printed in your terminal (normally `http://localhost:5173`).

## Production build

```bash
npm run build
npm run preview
```

Vite creates the production-ready site in the `dist/` folder.

## How to use

1. Open Forma in your browser.
2. In **Profile**, enter your name, title, location, email, introduction and skills.
3. In **Projects**, edit the sample projects, remove unwanted ones or add new projects.
4. In **Style**, choose a theme and accent colour.
5. Review the live preview.
6. Select **Save changes** to store your editor data in this browser, or **Export HTML** to download your standalone portfolio.
7. Upload the exported HTML file to a static hosting provider to publish it online.

> Local saving uses `localStorage` in the current browser. It is not cloud sync and will not automatically follow you to another device or browser.

## Deploy the generator to GitHub Pages

The easiest deployment options are Vercel or Netlify. For GitHub Pages, configure Vite's `base` to match your repository name (for example, `base: '/3d-portfolio-generator/'` in `vite.config.js`), build the project, and publish the generated `dist/` directory using GitHub Actions or the Pages settings.

## Project structure

```text
3d-portfolio-generator/
├── public/
├── src/
│   ├── components/
│   │   ├── PortfolioPreview.jsx
│   │   └── Scene.jsx
│   ├── lib/
│   │   └── defaults.js
│   ├── App.jsx
│   ├── main.jsx
│   └── styles.css
├── .gitignore
├── index.html
├── LICENSE
├── package.json
└── README.md
```

## Current scope and notes

This repository is a client-side project. It does not currently include user accounts, a cloud database, server-side publishing, AI-generated copy or permanent public portfolio URLs. Portfolio data is stored in the browser and the exported HTML is a static file. These can be added as future enhancements with an authentication provider, database and hosting integration.

## Future improvements

- User authentication and cloud portfolio storage
- More 3D scenes and editable layout templates
- Uploadable profile and project images
- Custom domains and one-click publishing
- AI-assisted bio and project description writing
- Accessibility settings and reduced-motion mode

## Contributing

Contributions, issues and feature requests are welcome. Fork the repository, create a feature branch, make your changes and open a pull request.

## License

Distributed under the MIT License. See [`LICENSE`](LICENSE) for details.
