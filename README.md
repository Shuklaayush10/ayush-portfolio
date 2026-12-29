# Ayush Shukla | Interactive portfolio

A React 19, Vite, TypeScript and Tailwind portfolio with local artwork and fonts. Framer Motion handles layout and reveal transitions. Canvas renders the particle field and interactive cursor. Lucide and React Icons supply the controls and technology marks.

## Run locally

Install Node.js 22.12+ or Node 24 and npm. Extract the ZIP and open its folder in VS Code. Run these commands in the folder that contains package.json.

```sh
npm ci
npm run dev
```

Open the local address printed by Vite. For a production test run `npm run build` and then `npm run preview`. The build type-checks the project and writes static files to `dist/`. Serve over HTTP or HTTPS at the domain root. Opening index.html directly from the file system will not load the modules.

## Personalize before sharing

- Edit `src/data.ts` for profile, skill categories, learning list, projects, education, additional history and credentials. Names in the learning array move into their own branch. The default list is empty pending confirmation. Skill icon and description arrays follow the first occurrence of each skill across categories.
- Replace public/share.jpg and the og:image URL in index.html for your final domain.
- Project covers are concept art. Keep cover0.webp through cover4.webp in project order. Add optional repo, demo, screens (an array of local image URLs), status, challenge, solution and future only when accurate. Use plans for proposed functionality. Category numbers follow filters in data.ts.
- For a real certificate add an object to certificates using name, category (matching a filter), issuer, date, id, image (a local preview image), optional logo, verify URL and file (for example a PDF). Put files under public and reference them with root-relative paths. Only publish information you want visible. Leave the array empty until verified. Append real history entries with title, organization and details.
- Update SEO text and project screenshots separately if the portfolio changes. Local font licenses are in the respective @fontsource-variable package directories after installation.

## Optional connections

Copy .env.example to .env.local or use hosting environment variables. Restart Vite after changes and rebuild for production. VITE_ values are public. Never put a token, password or private key here.

| Variable | Value |
| --- | --- |
| VITE_GITHUB | GitHub username only |
| VITE_LINKEDIN, VITE_INSTAGRAM, VITE_LEETCODE | Full profile URLs including https |
| VITE_EMAIL | Public contact email for copy, social link and email app fallback |
| VITE_FORMSPREE_ID | Form ID only, the final segment of your Formspree form endpoint |

Create a form at [Formspree](https://formspree.io/), confirm your receiving address and allow the production origin. Set its ID, rebuild and send a test message to your own inbox. The UI reports success only after a successful HTTP response. Without a form ID it opens the configured email app, or offers a local text draft if there is no address. In-app draft downloads never send data.

GitHub reads public user data, up to 100 recently updated repositories and recent events from api.github.com. The contribution calendar uses github-contributions-api.jogruber.de. Both receive the public username when configured. Language counts are based on each returned repository’s primary language. Set featuredRepos to repository names from this set, otherwise recent repositories appear. External services may restrict requests or rate-limit anonymous users. No credentials are needed. A retry control appears on failed responses.

## Deploy

### Vercel

Push the extracted project to a Git repository without node_modules, dist or .env.local. Import that repository into a new Vercel project. Choose Vite with the folder containing package.json as root. Use npm run build and dist as the output. Add the public environment variables, deploy and test the production URL.

### Netlify

Import the same repository as a new site. Set the build command to npm run build and publish directory to dist. Configure Node 22.12+ and the same public variables before deployment. For a manual deploy, build locally and drop the dist folder into Netlify Drop. Rebuild on any data or environment change.

## Navigation and checks

D switches developer view, R recruiter view, F focus, T theme and the backtick opens the command console. Escape closes a panel or effect. Settings at bottom right contains sound, modes, motion, cursor, particles, assistant and reset. Preferences persist in this browser. Audio always starts disabled. The included lo-fi instrumental is original. Rain and wind use filtered noise and key and click feedback use short synthesized tones.

Try help in the terminal, then whoami and the up and down arrows. Try matrix, coffee, sleep, wake, weather and sudo hire ayush. Type ayush outside fields or click the logo five times for extra effects. No shell commands are executed.

Before public release, check mobile and desktop navigation, the expanded room hotspots, theme changes, project filters, résumé download, editor search and tabs, print preview, form validation and delivery, external links, and certificate zoom and download with genuine data. Verify attribution and content after replacing any artwork.

## Particle animation

The opening starts alongside the page content. Use Replay intro to restart it. Scroll either way to move between the five surfaces in src/Field.tsx. The pointer repels nearby particles. Click or tap for a ripple. The separate cursor and trails live in src/Dust.tsx. Focus mode and system reduced motion disable the animated effects. Theme and motion preferences use the kestrel-v1 local storage key.

Particle lettering in src/Trace.tsx and project illustrations in src/Sculpture.tsx run only while visible.

## Opening and section transitions

The animation in src/Assembly.tsx begins with a single dot and splits it ten times. The resulting positions seed both the moving sculpture and the particles that form the homepage. Scroll, tap, or press Escape to skip. Replay intro restarts from the top. As each content block enters the viewport, a canvas samples its real text and edges, then particles converge on those positions before handing off to the interactive elements. The animations do not lock scrolling. Focus mode, reduced motion and the particle field switch bypass the opening.
