NarVis Animation Atlas v31 — Fast Auto Teasers

One-time setup:
1. Copy app.js and index.html into the existing site's root (overwrite).
   Add build_teasers.py at the same level. Do NOT run it locally.
2. Upload all three files to your GitHub repository's publishing branch.
   Also upload .github/workflows/atlas-pages.yml to that exact path.
   macOS Finder: Command+Shift+. toggles hidden files to reveal .github.
   If the web uploader does not accept .github, use GitHub > Add file >
   Create new file, type .github/workflows/atlas-pages.yml in the filename
   field, and paste the included workflow's entire contents.
3. GitHub > Settings > Pages > Build and deployment > Source:
   choose "GitHub Actions". Do not add a second Pages workflow template.
   If another custom Pages deployment workflow exists, disable it to avoid
   competing deployments. The included workflow runs on the default branch.
4. Open Actions > Build and deploy Atlas (fast teasers).
   If it hasn't run successfully, choose Run workflow on the default branch.
   Wait for the build and deploy jobs to complete successfully.
5. Verify https://chisubmit.github.io/CHI2027PosterTaxonomy/teaser/atlas-index.json
   (the file is generated in the published artifact, NOT committed to the repo).
   Refresh your website.

After this one-time setup, just upload new images as usual.
No Python script to run, no manual index, no manual conversion.
The workflow automatically rebuilds and deploys when the default branch changes.

Localhost: continue to run your original Start_Atlas.command.
Localhost uses the original direct image lookup without a manifest.
Hosted website: one generated index is read per atlas session.
Grid/List use smaller WebP previews when they are smaller than the original.
Detail uses the original image, with the original full-size link unchanged.
Animated images and SVG keep their original file. No source images are modified.
If the index fails to load, the website falls back to v30 direct lookup.
No changes to CSS, CSV, taxonomy, chart calculations, or layout.

The existing teaser folder should remain at website root, next to index.html.
Use numeric CSV No. as the image filename (e.g. 1.PNG or 7.webp).
Supported formats are PNG, JPG/JPEG, WebP, GIF, AVIF, and SVG.
Keep originals in teaser/. The generated previews and atlas-index.json are only
in the deployed site, so you do not upload them manually.

Rollback: use the v30 app.js and index.html again, disable this workflow,
and restore Settings > Pages > Source > Deploy from a branch with the
previously used branch and directory. Do not delete existing teaser photos.
