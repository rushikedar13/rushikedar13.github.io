# Rushikesh Kedar — Portfolio Website

A clean, responsive, zero-build static portfolio website generated from `Rushikesh_Kedar_Resume_SD.pdf`. Ready to deploy directly to **GitHub Pages**.

## Included Files

- `index.html` — Semantic page structure with About, Experience, Projects, Skills, Education, Certifications, and Contact sections
- `styles.css` — Responsive dark/light theme styling with CSS variables and subtle scroll animations
- `script.js` — Theme switcher, mobile navigation drawer, project filtering, project detail modal, copy-to-clipboard buttons, scroll progress bar, and `mailto:` contact form
- `Rushikesh_Kedar_Resume_SD.pdf` — Resume PDF linked for viewing and direct download
- `.nojekyll` — Tells GitHub Pages to serve the static files directly without Jekyll processing

## Run Locally

Open `index.html` directly in your browser, or run a simple local server:

```powershell
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Host on GitHub Pages

1. Create a **public** repository on GitHub (e.g. `rushikedar13.github.io` for a personal URL like `https://rushikedar13.github.io/`, or `portfolio` for `https://rushikedar13.github.io/portfolio/`).
2. In this folder, run:

   ```powershell
   git init
   git add .
   git commit -m "Initial portfolio website"
   git branch -M main
   git remote add origin https://github.com/rushikedar13/<repo-name>.git
   git push -u origin main
   ```

3. On GitHub, open your repository → **Settings** → **Pages**.
4. Under **Build and deployment**, set:
   - **Source:** Deploy from a branch
   - **Branch:** `main` and folder `/ (root)`
5. Click **Save** and wait 1–2 minutes for GitHub Pages to publish your live site URL.

## Updating Your Portfolio

Whenever you update your resume or want to add a project:
- Replace `Rushikesh_Kedar_Resume_SD.pdf` with the new PDF (keep the same filename), and/or edit `index.html` and `script.js`.
- Commit and push to `main` — GitHub Pages automatically redeploys.
