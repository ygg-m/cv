# CV

Personal CV website built with plain HTML, CSS and JavaScript.

Live: https://ygg-m.github.io/cv

## Usage

```sh
npm install
npm start      # serve locally
npm test       # run the Cypress tests
```

Deploys happen automatically: pushing to `main` runs the tests and Lighthouse CI (`.github/workflows/ci.yml`), then publishes to GitHub Pages. In the repo settings, set Pages source to "GitHub Actions".

## Structure

- `index.html` – page
- `css/styles.css` – styles
- `js/` – scripts
- `assets/` – images (profile, career, education, projects)
