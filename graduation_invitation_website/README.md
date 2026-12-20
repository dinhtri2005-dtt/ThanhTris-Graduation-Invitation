# Personal Graduation Invitation Website

A responsive graduation invitation website with an interactive envelope opening, navy/white/champagne-gold palette, story section, event details, photo gallery and email-based RSVP.

## Run locally
1. Extract the ZIP.
2. Open `index.html` in a browser. For best results, use VS Code + Live Server.

## Personalize before publishing
- In `index.html`, update the name, school, date, time, venue and address.
- The venue, date, time, contact phone and Google Maps search link have been filled in. Update them in `index.html` if needed.
- Three styled photo placeholders are included. To add photos later, replace each `.photo-placeholder` block in `index.html` with an image tag pointing to your photo in `assets/`.
- RSVP is preconfigured to `dinhtri2005@gmail.com` in `script.js`.
- Change `Class of 2026` if needed.

## Publish with GitHub Pages
1. Create a new public GitHub repository.
2. Upload all files and folders from this project.
3. Open Settings → Pages.
4. Select Deploy from a branch → `main` → `/ (root)` → Save.
5. GitHub Pages will provide your website URL.

## Notes
- This is a static website; RSVP uses the visitor's email app via `mailto:`. For a database-backed RSVP form, connect Formspree, Google Forms or another form service.
- Google Fonts requires an internet connection.
- Use photos you own or have permission to publish.
