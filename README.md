# Jitendra & Preeti — Wedding Invitation

A responsive React + Vite wedding invitation website.

## 1. Requirements
- Install Node.js (LTS): https://nodejs.org/
- A GitHub account
- A Vercel account (free plan is sufficient for this static site)

## 2. Run locally
Open this folder in VS Code. In its terminal run:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173).

To test the production build:

```bash
npm run build
npm run preview
```

## 3. Add background music
The website has a Play music button. Browsers require a user click before audio can start.
Add an MP3 that you own or are licensed to use at:

`public/audio/wedding-music.mp3`

Do not use a commercial film song unless you have the necessary permission. After adding the file, run `npm run dev` and test the music button.

## 4. Publish on GitHub
1. Sign in to https://github.com/
2. Click **New repository**.
3. Name it `jitendra-preeti-wedding`.
4. Choose **Public** (or Private if preferred), then **Create repository**.
5. In VS Code, open this project folder and open Terminal.
6. Run the following commands, replacing the URL if your repository name differs:

```bash
git init
git add .
git commit -m "Create wedding invitation website"
git branch -M main
git remote add origin https://github.com/Sshaka108/jitendra-preeti-wedding.git
git push -u origin main
```

If Git asks you to authenticate, complete the browser sign-in prompt. Never share a GitHub password or token in chat.

## 5. Deploy on Vercel
1. Open https://vercel.com/ and sign in.
2. Choose **Add New → Project**.
3. Import `jitendra-preeti-wedding` from GitHub. Authorize Vercel to access that repository if asked.
4. Vercel should detect Vite automatically.
5. Confirm:
   - Framework Preset: **Vite**
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Root Directory: `./`
6. Click **Deploy**.
7. When deployment finishes, open the generated `.vercel.app` URL and test it on a phone.

Every push to the connected production branch can trigger a fresh deployment.

## 6. Before sharing with guests — verify these details
The first draft uses the spellings and details read from the supplied card. Please verify:
- Groom's full name: Jitendra Singh (card also uses "Ch. Jitendra Singh").
- Bride's name: Preeti.
- Bride's parents: Smt. Geeta Devi and Shri Manveer Singh.
- Invitation hosts: Smt. Gayatri Devi and Shri Kripipal Singh.
- 14 February 2027: Lagan Sagai at 3:00 PM; Preeti Bhoj at 4:00 PM; Family Residence, Village Kolana, PO Bajna, District Mathura.
- 16 February 2027: Ghudchadhi at 4:00 PM; Baraat departure at 5:00 PM; Gomti Resort, Kher Bypass Road, Aligarh.
- Confirm the exact resort map pin and address with the family. The map link currently searches by venue name and road.
- Confirm whether all four event times are correct and whether the wedding ceremony itself needs a separate time.

Contact numbers on the physical card are intentionally not published on the website in this first draft. Add them only if the family wants them public.

## 7. Edit invitation details
Most content is in `src/main.jsx`. Search for the displayed text and update it. Event map URLs are in each `EventCard` call. The countdown date is set near the top of `src/main.jsx` in `WEDDING_DATE`.

## Important
This is a first working design draft, not a final verified invitation. Test every spelling, date, time, family name and map location with the family before sharing publicly.
