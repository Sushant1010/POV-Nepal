# Deploy POV Nepal for Free

Your project is ready to deploy. Here are two **free** options:

---

## Option 1: Vercel (recommended, ~2 minutes)

Vercel is made by the Next.js team. Free tier includes unlimited personal projects and automatic HTTPS.

### Deploy with GitHub

1. **Push your code to GitHub**
   - Create a new repo at [github.com/new](https://github.com/new) (e.g. `pov-nepal`).
   - In your project folder, run:
   ```bash
   cd "c:\Users\SushantMaharjan\Documents\Sushant\POV"
   git init
   git add .
   git commit -m "Initial commit - POV Nepal site"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/pov-nepal.git
   git push -u origin main
   ```
   (Use your actual GitHub username and repo URL.)

2. **Deploy on Vercel**
   - Go to [vercel.com](https://vercel.com) and sign in with **GitHub**.
   - Click **Add New…** → **Project**.
   - Import your `pov-nepal` repository.
   - Leave **Root Directory** as `.` (or set it to the folder that contains `package.json` if the repo root is higher).
   - Click **Deploy**. No extra settings needed for Next.js.

3. **Your site will be live** at `https://pov-nepal-xxx.vercel.app`. You can add a custom domain later in the Vercel dashboard.

### Deploy with Vercel CLI (no GitHub required)

1. Install Vercel CLI and log in:
   ```bash
   npm i -g vercel
   vercel login
   ```

2. From your project folder, deploy:
   ```bash
   cd "c:\Users\SushantMaharjan\Documents\Sushant\POV"
   vercel
   ```
   Follow the prompts (link to existing project or create new one). Your site will get a URL like `https://pov-nepal-xxx.vercel.app`.

---

## Option 2: Netlify (free)

1. Push your project to **GitHub** (same as step 1 above).
2. Go to [netlify.com](https://www.netlify.com) and sign in with GitHub.
3. **Add new site** → **Import an existing project** → choose **GitHub** and your repo.
4. Set:
   - **Build command:** `npm run build`
   - **Publish directory:** `.next` (or leave as default; Netlify has Next.js support and may set this for you)
   - **Base directory:** (leave empty if the repo root is your Next.js app)
5. Click **Deploy**. You’ll get a URL like `https://random-name-xxx.netlify.app`.

---

## After deployment

- **Vercel:** Environment variables (if you add any later) go in Project → Settings → Environment Variables.
- **Custom domain:** In either platform, add your domain in the site’s domain settings.
- **Updates:** With GitHub connected, push to `main` and the site will auto-redeploy.

Your `vercel.json` is already set; no code changes are required for deployment.
