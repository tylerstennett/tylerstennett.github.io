# CLAUDE.md

Personal academic website for Tyler Stennett, served at https://tylerstennett.github.io. A hand-built Jekyll site (no theme gem) deployed natively by GitHub Pages.

## Repository conventions

### Commits

Use Conventional Commits: `<type>: <subject>` with an imperative, lowercase subject and no trailing period.

- Types: `feat`, `fix`, `docs`, `style`, `refactor`, `chore`
- Examples: `feat: add publications page`, `fix: correct active nav state on blog posts`, `chore: update cv pdf`

### Branches

- Name branches `<type>/<kebab-case-name>` using the same types as commits.
- Examples: `feat/site-scaffold`, `fix/nav-mobile`, `docs/update-readme`
- Merge into `main`; `main` is what GitHub Pages deploys.

## Project structure

- `_config.yml` — site metadata, plugins, permalink style, front-matter defaults
- `_layouts/` — `default` (skeleton), `home` (hero + news + selected pubs), `page`, `post`
- `_includes/` — shared markup and icons, plus small inline scripts for navigation, dark mode, and publication search
- `_sass/` — `_variables` (fonts and colors), `_base` (typography), `_layout` (header, container, footer), `_home` (masthead and news), and `_components` (publication entries, section pages, CV)
- `_data/` — `publications.yml`, `talks.yml`, `teaching.yml` drive the corresponding pages
- `_posts/` — news items and occasional longer posts, listed at `/news/`
- Section pages at the repo root: `index.md`, `publications.md`, `cv.md`, `teaching.md`, `talks.md`, `news.md`
- `assets/` — `css/main.scss` (Sass entry point), `img/` (profile photo), `files/` (CV PDF)

## Editing content

- Publications, talks, and teaching entries live in `_data/*.yml` — edit the YAML, not the pages.
- News items are files in `_posts/` named `YYYY-MM-DD-slug.md`; the four most recent appear on the homepage.
- The first three publications with `selected: true` appear on the homepage. Optional `art` values of `sakura`, `hamster`, or `graph` select an illustration from `assets/img/selected-papers.webp`. Omit the field for a text-only entry.
- The homepage serves `assets/img/headshot.jpg`, a web-optimized (640px JPEG) version of the full-res source `assets/img/headshot_square.png` (which is excluded from the built site). To update the photo, replace the source and regenerate: `sips -Z 640 -s format jpeg -s formatOptions 85 assets/img/headshot_square.png --out assets/img/headshot.jpg`.
- Link previews use `assets/img/og-banner.jpg`, a 1200×630 banner with the headshot, name, title, and Tech Tower illustration. It is the default `image` in `_config.yml`. A page can override it with its own `image:` front matter. If the headshot or title changes, regenerate the banner to match, then re-scrape with LinkedIn Post Inspector.
- The CV page (`cv.md`) embeds `assets/files/Tyler_Stennett_CV.pdf` in an inline viewer with download and open-in-new-tab buttons (touch devices get only the buttons). To update the CV, replace the PDF in place, keeping the filename, and bump `updated` in the front matter of `cv.md`.
- Never edit `_site/` — it is generated output and gitignored.

## Local development

Requires Ruby 3.3 specifically — macOS system Ruby (2.6) is too old, and newer Rubies (4.x) make bundler resolve an outdated `github-pages` gem. Ruby 3.3 matches what GitHub's Pages builder runs. One-time setup:

```sh
brew install ruby@3.3
echo 'export PATH="/opt/homebrew/opt/ruby@3.3/bin:$PATH"' >> ~/.zshrc && exec zsh
bundle config set --local path vendor/bundle
bundle install
```

Then to serve locally:

```sh
bundle exec jekyll serve --livereload
# → http://localhost:4000
```

## Deployment

Push to `main`; GitHub Pages builds the site natively with the `github-pages` gem. Do not add a GitHub Actions workflow, and only use plugins on the github-pages whitelist (currently jekyll-seo-tag, jekyll-feed, jekyll-sitemap).

Because the github-pages gem pins Jekyll 3.x with an old Sass converter, `_sass/` must use `@import` — not the modern `@use`/`@forward` module system.

## Design notes

- Theme colors live in `_sass/_variables.scss`. The site defaults to light mode. The header toggle saves the visitor's preference in local storage.
- The site serves Newsreader and DM Sans from `assets/fonts/` with their SIL Open Font Licenses. Keep fonts local.
