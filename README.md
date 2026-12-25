# Portfolio workspace

Local development workspace for **[alshammari.dev](https://alshammari.dev/)**.

Portfolio changes are reviewed locally before publication. After the owner's
explicit approval, publishing the reviewed version to `main` starts the automatic
GitHub Pages deployment.

- **Source:** [Abdu114hf16/Abdu114hf16.github.io](https://github.com/Abdu114hf16/Abdu114hf16.github.io)
- **Local folder:** `/home/mudeer/projects/Official_Portfolio`
- **Stack:** React, TypeScript, Vite, and npm
- **Hosting:** GitHub Pages, deployed by GitHub Actions from `main`

## Open and run

Open `portfolio.code-workspace` in VS Code, or open this folder in your editor.
Run the following commands from the project root:

```bash
nvm install
nvm use
npm ci
npm run dev -- --host 127.0.0.1 --port 5173 --strictPort
```

Open **http://localhost:5173**. Saving a source file updates the local site.
Stop the server with **Ctrl+C**.

Node.js **24.x** matches the deployment workflow; `.nvmrc` selects it when using
nvm. If Node 24 is already installed without nvm, start with `npm ci`.

When using VS Code Remote SSH on this machine, forward port **5173** in the
**Ports** panel and open the forwarded address on your computer.

### Editor tasks

Choose **Terminal → Run Task**:

| Task | Purpose |
| --- | --- |
| `Portfolio: dev` | Start the live development server on port 5173 |
| `Portfolio: check` | Run lint, tests, type checking, and the production build |
| `Portfolio: preview` | Build and serve the production output on port 4173 |

**Ctrl+Shift+B** runs `Portfolio: check`. Stop a server task with
**Terminal → Terminate Task**.

## Where to edit

| Change | File or folder |
| --- | --- |
| Name, bio, experience, education, skills, credentials, social links, and page metadata | `src/data/site.ts` |
| Project titles, summaries, tags, ordering, publication status, and resource links | `src/data/projects.ts` |
| Full project case studies | `src/pages/articles/` |
| Project article registration | `src/pages/articles/Article.tsx` |
| Home, project listing, CV, and contact pages | `src/pages/` |
| Company details and responsibilities | `src/pages/Experience.tsx` and `EXPERIENCE` in `src/data/site.ts` |
| Shared navigation and reusable UI | `src/components/` |
| Moving tools bar | `src/components/ToolStrip.tsx` |
| Colours, typography, and base styles | `src/styles/` |
| Page-specific styling | The corresponding `*.module.css` file |
| Images and public documents | `public/img/` and `public/docs/` |
| Web CV summary and experience wording | `CV_SUMMARY` and `EXPERIENCE.bullets` in `src/data/site.ts` |
| Pending case-study assets | `src/data/pendingAssets.ts` |
| Custom domain | `public/CNAME` and `SITE.origin` in `src/data/site.ts` |
| Deployment workflow | `.github/workflows/deploy.yml` |

Files in `public/` are available at the website root: for example,
`public/img/example.webp` is referenced as `/img/example.webp`.

Source CV PDFs are kept outside the project at
`/home/mudeer/.local/share/portfolio-cv-source/`. The `/cv` route renders the web
CV; no CV PDF is included in the build or served by the development workspace.

### Add or update a project

1. Edit the project catalogue in `src/data/projects.ts`. Use a unique slug;
   `featuredRank` controls featured ordering. Set `status: 'draft'` while preparing
   an entry, and `status: 'published'` when ready.
2. Add or update its case-study component in `src/pages/articles/`, following an
   existing article. Register a new slug in `src/pages/articles/Article.tsx`.
3. Put supporting images and documents under `public/` and reference their
   root-relative paths.
4. Run `npm run check`, then inspect the production preview.

The build derives project routes, sitemap entries, and share metadata from the
catalogue. It also checks that published projects have registered article routes.

## Validate and preview

```bash
npm run check
npm run preview -- --host 127.0.0.1 --port 4173 --strictPort
```

Open **http://localhost:4173** to inspect the built site. With Remote SSH,
forward port **4173** as well. Check the home page, a direct case-study URL,
the CV, and both colour themes.

Additional maintenance commands:

| Command | Purpose |
| --- | --- |
| `npm run lint` | Lint source files |
| `npm test` | Run the existing automated tests |
| `npm run build` | Type-check, bundle, and generate per-route HTML in `dist/` |
| `npm run check:links` | Check internal targets and external links after building; requires network access |
| `npm run verify` | Audit the running production preview in Chromium, including themes, mobile overflow, and CV printing |
| `npm run report:assets` | Report portfolio assets |

The browser audit expects the preview at `http://localhost:4173` by default.
If Chromium is not found automatically, set `CHROME_PATH` to your installed
Chromium executable. For another port, use
`npm run verify -- http://localhost:4178`.

## Publish an update

The GitHub Actions workflow builds the source and deploys `dist/` when a commit
is pushed or merged to **`main`**. Local previews do not publish changes.

1. Check the active branch and review your changes:

   ```bash
   git status --short --branch
   git diff
   npm run check
   ```

2. On your feature branch, stage the files you intend to publish and commit
   them. For example, after updating profile content:

   ```bash
   git add src/data/site.ts
   git commit -m "Update portfolio profile"
   git push -u origin HEAD
   ```

3. Open a pull request into `main` using GitHub or the CLI:

   ```bash
   gh pr create --base main --fill
   ```

   Review the full branch diff before merging. If the branch has diverged from
   `main`, reconcile those changes as part of the review.

4. After merging, monitor **Actions → Deploy to GitHub Pages**, or run:

   ```bash
   gh run list --workflow deploy.yml --branch main --limit 5
   ```

5. Open [alshammari.dev](https://alshammari.dev/) and verify the updated pages.

## Build output

`src/` and `public/` contain the editable site. `dist/` is regenerated by
`npm run build`; GitHub Actions uploads that output directly to Pages.
Per-route HTML and sitemap files are generated by `scripts/prerender.mjs`.
