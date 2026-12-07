# Beauty Sci-Artist

React + Vite website. Needs Node.js 22.12 or newer.

## Before you publish
Put these two files in the `public/` folder, with exactly these names. The site links to them.

- `professional-makeup-hygiene-checklist.pdf`
- `privacy.html`

## Run it on your computer
    npm install
    npm run dev

## Deploy to Netlify

**Option A: from the VS Code terminal**

    npm install
    npx netlify-cli login
    npx netlify-cli deploy --prod

**Option B: drag and drop**

    npm install
    npm run build

Then drag the `dist` folder onto https://app.netlify.com/drop

**Option C: GitHub**

Push this folder to a GitHub repository, then in Netlify choose "Add new project" and import it.
The settings are read from `netlify.toml`.

## Where to edit
- Text and sections: `src/components/`
- Colours and layout: `src/styles.css`
- Enquiry email address: top of `src/components/Contact.jsx`
- Page title and description: `index.html`
