# Beginner Deployment Guide — Windows, GitHub and Vercel

This guide assumes you are using Windows 11 and have little deployment experience.

## Part 1 — Extract and open the project

1. Download the ZIP file.
2. Right-click the ZIP and choose **Extract All**.
3. Move the extracted folder to a simple location, for example:

```text
C:\Users\mousa\OneDrive\Desktop\mousom-os-portfolio
```

4. Open Visual Studio Code.
5. Select **File → Open Folder**.
6. Choose the extracted `mousom-os-portfolio` folder.

## Part 2 — Install required software

Install or confirm:

1. **Node.js LTS**
2. **Git for Windows**
3. **Visual Studio Code**
4. **Google Chrome**

After installing Node.js, open Command Prompt and run:

```bat
node -v
npm -v
```

After installing Git, run:

```bat
git --version
```

## Part 3 — Run the website on your computer

In Visual Studio Code, select **Terminal → New Terminal**.

Run:

```bat
npm install
```

Wait until installation finishes. Then run:

```bat
npm run dev
```

Open this address in Chrome:

```text
http://localhost:3000
```

To stop the website, return to the terminal and press:

```text
Ctrl + C
```

## Part 4 — Check that the project is ready

Run:

```bat
npm run lint
npm run build
```

A successful build ends with a route table showing `/` as a static page.

## Part 5 — Edit your information

Open:

```text
data\portfolio.ts
```

This is the main content file. Change:

- Name
- Email
- Phone
- LinkedIn
- GitHub
- Preferred locations
- Skills
- Project text
- Credential names
- Timeline content

Save with `Ctrl + S`. The browser updates automatically while `npm run dev` is running.

## Part 6 — Replace the résumé later

Prepare your updated PDF and rename it exactly:

```text
Mousom_Koley_Resume.pdf
```

Replace this file:

```text
public\resume\Mousom_Koley_Resume.pdf
```

Do not change the filename unless you also update the `resume` value inside `data\portfolio.ts`.

## Part 7 — Use or remove the photograph

The supplied photograph is stored here:

```text
public\profile\photo-optional.jpeg
```

It is not displayed because the current design uses an AI intelligence core instead of a portrait. You may delete the image without breaking the website.

## Part 8 — Create the GitHub repository

1. Sign in to GitHub.
2. Click the **+** icon.
3. Select **New repository**.
4. Repository name:

```text
mousom-os-portfolio
```

5. Choose **Public**.
6. Do not add another README, `.gitignore` or licence during creation.
7. Click **Create repository**.

## Part 9 — Upload from Command Prompt

In the VS Code terminal, run:

```bat
git init
git add .
git commit -m "Build interactive AI ML portfolio"
git branch -M main
git remote add origin https://github.com/Mousam098/mousom-os-portfolio.git
git push -u origin main
```

When GitHub asks you to sign in, complete the browser authentication.

If the repository URL differs, copy the exact URL from GitHub and use it after `git remote add origin`.

## Part 10 — Free hosting with Vercel

1. Open Vercel.
2. Choose **Continue with GitHub**.
3. Allow access to the `mousom-os-portfolio` repository.
4. Click **Add New → Project**.
5. Import `mousom-os-portfolio`.
6. Vercel should detect **Next.js** automatically.
7. Keep the default settings.
8. Click **Deploy**.

After deployment, Vercel provides a free URL similar to:

```text
mousom-os-portfolio.vercel.app
```

## Part 11 — Updating the live website

Edit files in VS Code and run:

```bat
git add .
git commit -m "Update portfolio content"
git push
```

Vercel automatically rebuilds and publishes the update.

## Part 12 — Accounts required

Mandatory:

- GitHub
- Vercel
- Professional Gmail account

For future credentials:

- IBM SkillsBuild
- Oracle MyLearn
- Microsoft Learn

A paid domain, paid template, paid server and paid animation package are not required.

## Part 13 — Common errors

### `npm is not recognized`

Install Node.js LTS, restart VS Code, then run `node -v` again.

### Port 3000 already in use

Next.js normally selects another port. Open the address displayed in the terminal.

### Git asks for identity

Run:

```bat
git config --global user.name "Mousom Koley"
git config --global user.email "koleymousom098@gmail.com"
```

### `remote origin already exists`

Run:

```bat
git remote remove origin
git remote add origin https://github.com/Mousam098/mousom-os-portfolio.git
```

### Resume button opens an old file

Replace `public\resume\Mousom_Koley_Resume.pdf`, commit and push again.
