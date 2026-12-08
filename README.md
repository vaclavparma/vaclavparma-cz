# vaclavparma-cz

Source code for my personal website — [vaclavparma.cz](https://vaclavparma.cz).

Built with [Astro](https://astro.build/). The landing page and CV are in Czech and English, the rest of the site is English only.

## Requirements

- Node.js `>=22.12.0`

## Development

```sh
npm install
npm run dev
```

The site runs at `http://localhost:4321`.

## Scripts

| Command           | Description                          |
| :---------------- | :----------------------------------- |
| `npm run dev`     | Start local dev server               |
| `npm run build`   | Build production site to `./dist/`   |
| `npm run preview` | Preview the production build locally |
| `npm run astro`   | Run Astro CLI commands               |

## Project structure

```
public/          # Static assets
src/
  components/    # Astro components
  layouts/       # Page layouts
  pages/         # Routes: /cs, /en (landing pages), 404
```

## Deployment

Hosted on Cloudflare. Redirects live in `public/_redirects`: `/` → `/cs`, and `/cv`, `/cs/cv`, `/en/cv` → the CV PDF.
To update the CV, overwrite `public/cs/Parma_CV_CS.pdf` / `public/en/Parma_CV_EN.pdf`.

## License

MIT License. See [LICENSE](LICENSE) for details.
