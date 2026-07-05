# Your Portfolio

A React + Tailwind CSS portfolio site, built with Vite.

## Running it locally

You'll need [Node.js](https://nodejs.org) installed (v18 or newer).

1. Open a terminal in this folder
2. Install dependencies:
   ```
   npm install
   ```
3. Start the local dev server:
   ```
   npm run dev
   ```
4. Open the URL it prints (usually `http://localhost:5173`) in your browser

The page will auto-reload any time you save a change.

## Editing your content

Open `src/App.jsx` — everything you need to change lives in the constants
near the top of the file:

- `PROFILE` — your name, title, bio, resume link
- `SOCIAL` — email, GitHub, LinkedIn
- `EDUCATION` — your school and degree
- `PROJECTS` — your projects
- `SKILLS` — your skill tags
- `CERTIFICATIONS` — certificates/achievements

## Making the contact form work

The form is wired to [Formspree](https://formspree.io). To activate it:

1. Create a free account at formspree.io and make a new form
2. Copy the endpoint it gives you (`https://formspree.io/f/xxxxabcd`)
3. In `src/App.jsx`, find `FORMSPREE_ENDPOINT` and paste your endpoint in

## Putting it online (for free)

Once you're happy with it locally:

1. Run `npm run build` — this creates a `dist` folder with your finished site
2. Deploy that `dist` folder for free using [Netlify Drop](https://app.netlify.com/drop)
   (just drag the folder onto the page), or connect the project to
   [Vercel](https://vercel.com) or [Netlify](https://netlify.com) via GitHub
   for automatic deploys whenever you push changes.
