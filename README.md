# Welcome to your Lovable project

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Open your project in the [Lovable editor](https://lovable.dev) and keep building.

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: connect the project to GitHub and every change made in Lovable is committed straight to your repository.
- **Full ownership**: this code is yours. Push to your repository and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

## Built with

- TanStack Start
- TypeScript
- React
- Tailwind CSS

## Free GitHub Pages hosting

The site will be at `https://ayu37071.github.io/my-rasmalai/`.

### One-time setup on GitHub

1. Open **my-rasmalai**. Free Pages on GitHub Free requires a **public** repository.
   Anyone can read a public repository, including your letter and photos;
   choose this only if you are comfortable making them public.
2. Open **Settings → Pages**.
3. Under **Build and deployment → Source**, choose **GitHub Actions**.
4. Open **Actions → Deploy to GitHub Pages → Run workflow**, select **main**,
   and click **Run workflow**. Future pushes to **main** deploy automatically.
5. Once the workflow is green, return to **Settings → Pages** to open the site.

No custom secrets, environment variables, paid APIs, or running backend are needed.
GitHub supplies the workflow permissions automatically. Free hosting is subject
to GitHub's Pages and Actions usage limits.

### Static export

`bun run build:pages` includes the original photographs, uses the Vite base
`/my-rasmalai/`, and uses TanStack's native prerender without a Nitro deployment
adapter. It generates a distinct HTML page for each of the three routes in
**dist/client** and preserves those pages when exporting static files to **dist**.
It does not copy a homepage or SPA shell into the other routes. Direct visits
and refreshes use each route's own directory index on GitHub Pages.
The exporter and workflow verify all three pages, local asset paths, JavaScript,
CSS, and exact bytes of all sixteen photos before uploading anything.
The workflow deploys **dist**, not the server bundle. Fonts continue using the
same free Google Fonts stylesheets. The normal Lovable preview stays unchanged.

Portable photo byte sources preserve all sixteen photographs so GitHub needs no
access to Lovable's protected preview or private storage credentials.
