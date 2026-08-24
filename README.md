# Adarsh Upadhyay — Developer Portfolio

A personal portfolio website built with **HTML5, CSS3, and vanilla JavaScript only** — no frameworks or libraries.

## Folder structure

```
portfolio/
│
├── index.html
├── style.css
├── script.js
│
├── assets/
│   ├── profile.jpg          ← your photo goes here
│   ├── resume.pdf           ← your resume goes here
│   ├── certificates/        ← certificate images/PDFs go here
│   └── projects/            ← project screenshots go here
│
└── README.md
```

## What you need to replace

The site is fully wired up and will run as-is, but several things are clearly
marked as placeholders and should be updated before you share it:

### 1. Profile photo
Add a photo named `profile.jpg` inside `assets/`. Until you do, the About
section shows a placeholder box telling you where to add it.

### 2. Resume
Add your resume as `assets/resume.pdf`. The "Download Resume" button in the
hero section already points to this path.

### 3. GitHub link and email
Search `index.html` for:
- `https://github.com/your-github-username` (appears in the hero, contact,
  and footer sections) — replace with your real GitHub profile URL.
- `your.email@example.com` — replace with your real email address (appears
  as `mailto:` links).

Each placeholder is also marked in the UI with a small red **"edit link"** tag
so it's obvious what still needs updating.

### 4. Certifications
In the **Certifications** section of `index.html`, each `.cert-card` has:
- `[ADD CERTIFICATE NAME]`
- `[ADD ISSUING ORGANIZATION]`
- `[ADD DATE]` / `[ADD CREDENTIAL ID]`
- `[ADD CREDENTIAL URL]`

Duplicate the `.cert-card` block for each certificate you have, and delete
the empty "Add another certificate" placeholder card once you're done.

### 5. Project screenshots and links
Add images to `assets/projects/` named:
- `astrologer-app.jpg`
- `learning-platform.jpg`
- `ai-data-project.jpg`

(or update the `src` paths in `index.html` to match your own filenames).
Replace the `#` placeholders in each project's **GitHub** / **Live Demo**
buttons with real links once available. The third project card is a
placeholder for your own AI/ML or data project — replace the title,
description, and tech tags with real details.

### 6. Achievements
The Achievements section has six placeholder cards (Certifications,
Hackathons, Academic, Leadership, Projects, Learning). Replace the
`[ADD ...]` text in each with real entries, or delete cards that don't apply.

### 7. Contact form
The form validates on the frontend only (required fields + email format) and
does **not** send real emails. To make it functional, connect a service like:
- [Formspree](https://formspree.io/)
- [EmailJS](https://www.emailjs.com/)
- Your own backend endpoint

## Running it locally

No build step is required — it's plain HTML/CSS/JS.

**Option A — just open it:**
Double-click `index.html` to open it directly in your browser.

**Option B — local server (recommended, avoids some browser file-path quirks):**
```bash
# Python 3
cd portfolio
python -m http.server 8000
# then visit http://localhost:8000
```
or, with VS Code, use the **Live Server** extension.

## Deploying with GitHub Pages

1. Create a new GitHub repository (e.g. `portfolio`).
2. Push this folder's contents to the repository:
   ```bash
   cd portfolio
   git init
   git add .
   git commit -m "Initial portfolio commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/portfolio.git
   git push -u origin main
   ```
3. On GitHub, go to **Settings → Pages**.
4. Under **Build and deployment → Source**, select **Deploy from a branch**.
5. Choose the `main` branch and `/ (root)` folder, then **Save**.
6. After a minute or two, your site will be live at:
   `https://YOUR_USERNAME.github.io/portfolio/`

## Features included

- Sticky navbar with smooth scrolling and active-section highlighting
- Mobile hamburger menu
- Dark/light theme toggle
- Scroll-reveal animations (IntersectionObserver)
- Animated skill bars
- Typing-effect terminal widget in the hero
- Filterable project grid
- Frontend contact form validation (required fields + email format)
- Dynamic footer copyright year
- Back-to-top button
- Responsive layout for desktop, tablet, and mobile
- Semantic HTML, SEO meta tags, and Open Graph tags

## Notes

- No information has been invented: certifications, achievements, GitHub
  repos, and live demo links are left as clearly marked placeholders for you
  to fill in with real details.
- Skill bar levels reflect general self-assessed comfort as a student, not
  professional benchmarks — adjust the `data-level` values in `index.html`
  (inside `.bar-fill`) to match your own honest assessment.
