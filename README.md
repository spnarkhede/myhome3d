# Narkhede Residence, public website

A static website for GitHub Pages or Vercel. No build step, no server code.

The 3D walkthrough is the landing page. Review address and other personal details before publishing. Do not add the quotation PDFs or `house-3d.html` to this repository.

## GitHub Pages

1. Create a public repository on GitHub, for example `home3d`.
2. Choose "Add file", then "Upload files". Drag the content of this folder into the page. Commit.
3. Open Settings, then Pages. Choose "Deploy from a branch", then `main` and `/ (root)`. Save.
4. After a few minutes the site is at `https://YOUR-NAME.github.io/home3d/`.

With git:

    git init -b main
    git add .
    git commit -m "Add website"
    git remote add origin https://github.com/YOUR-NAME/home3d.git
    git push -u origin main

GitHub does not show hidden files on a Mac or Windows PC while you drag. If `.nojekyll` is missing, the site still works.

## Vercel

1. Sign in to Vercel, choose "Add New", then "Project", and import the repository.
2. Framework: "Other". Leave the build command empty. Deploy.

## Pages

| Path | Content |
| --- | --- |
| `index.html` | Updated 3D walkthrough landing page |
| `detail-old.html` | Previous detailed start page |
| `rooms.html`, `rooms/` | 24 rooms: picture, plan, walls, wishes, checklist, questions |
| `checklist.html` | All items with decision, price and total. Export as CSV |
| `questions.html` | All questions with your answers |
| `record.html` | Your inputs in order |
| `documents.html`, `drawings/` | PDF files |
| `home/index.html` | 3D home, floor plan, blueprint |
| `vercel.json` | Headers for Vercel. GitHub Pages ignores it |

## Your entries

Ticks, prices and answers stay in your browser. "Save to file" makes a file that you load on another device. Do not commit that file. `.gitignore` leaves it out.

Pages ask search engines not to list them. Anyone with the link can open them.
