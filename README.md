# Portfolio (React + Tailwind + Framer Motion)

## 1. Edit your details
Open `src/data.js` and replace all placeholder text (name, skills, projects, links, resume URL, form endpoint).

## 2. Run locally
```bash
npm install
npm run dev        # development at http://localhost:5173
```

## 3. Build (required before Streamlit)
```bash
npm run build      # creates dist/index.html (single self-contained file)
```

## 4. Push to GitHub (commit `dist/` too!)
```bash
git init
git add .
git commit -m "Portfolio"
git branch -M main
git remote add origin https://github.com/<you>/<repo>.git
git push -u origin main
```

## 5. Run on Streamlit
Locally:
```bash
pip install -r requirements.txt
streamlit run streamlit_app.py
```
Online: go to https://share.streamlit.io -> New app -> pick your repo -> main file `streamlit_app.py` -> Deploy.

## Resume (already embedded from src/resume.pdf — replace that file to update)

## Contact form
Create a free form at https://formspree.io and paste the endpoint into `formEndpoint`.
