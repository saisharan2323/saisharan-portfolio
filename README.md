# Sai Sharan R — Interactive React Portfolio

A responsive, animated portfolio built with **React + Vite**. The profile photo is included in `public/profile.png`. The portrait has a gentle floating/zoom animation, with animated orbit rings and floating info cards. The page also includes responsive navigation, skills, project, education, volunteering, coaching and contact sections.

## 1. Install the prerequisites

1. Install **Node.js LTS** from https://nodejs.org/ (npm is included).
2. Restart your terminal after installation.
3. Check that both are installed:

```bash
node -v
npm -v
```

## 2. Open and run the project

1. Extract `saisharan-portfolio.zip`.
2. Open the extracted `saisharan-portfolio` folder in VS Code.
3. Open the VS Code terminal (**Terminal → New Terminal**).
4. Run:

```bash
npm install
npm run dev
```

5. Open the local address printed by Vite (usually `http://localhost:5173`).

To create and preview a production build:

```bash
npm run build
npm run preview
```

The production website is generated in the `dist` folder.

## 3. Project structure

```text
saisharan-portfolio/
├── public/
│   └── profile.png          # Your supplied portrait
├── src/
│   ├── main.jsx             # React portfolio content and interactions
│   └── styles.css           # Layout, responsive design and animations
├── index.html               # Browser entry HTML and page metadata
├── package.json             # Dependencies and run/build scripts
└── README.md                # Setup and publishing guide
```

## 4. Edit your details

Open `src/main.jsx`:
- Update the name, intro, skills, education, project and learning entries.
- Update the email, phone and LinkedIn links in the contact section.
- Replace `public/profile.png` with another portrait if you want (keep the same filename).
- If you add a real GitHub project, add its repository link to the project card.

## 5. Publish free with Netlify

1. Create a free account at https://www.netlify.com/.
2. Create a GitHub repository and upload the extracted project files.
3. In Netlify, choose **Add new site → Import an existing project**.
4. Connect GitHub and select your repository.
5. Set:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
6. Select **Deploy**. Netlify gives you a public `*.netlify.app` URL.
7. For later updates, push your changed files to GitHub; Netlify can redeploy automatically.

## 6. Alternative free publishing with Vercel

1. Create a free account at https://vercel.com/.
2. Import the project from GitHub.
3. Vercel should detect Vite automatically. Confirm:
   - **Framework preset:** Vite
   - **Build command:** `npm run build`
   - **Output directory:** `dist`
4. Click **Deploy**. You will receive a public `*.vercel.app` URL.

## Notes

- This is a front-end portfolio. It does not require a database or backend server.
- Keep your contact details current. Think carefully before making personal phone details public.
- The image motion is CSS-based (floating, gentle zoom and orbit effects), not a generated video.
- The supplied resume does not include a GitHub profile URL or additional project links, so none have been invented.
