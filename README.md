# You Are My 2027 ✨

A free, responsive New Year surprise maker inspired by the supplied KoiKoi reference screens. Build a personal greeting with a name, wishes, promises and up to three photos.

## Features
- Four-step guided creation flow.
- Purple / lavender / midnight-sky visual theme and subtle animations.
- Choose up to three wishes and three promises.
- Optional local photo selection (up to three images).
- Download the finished greeting as a standalone HTML keepsake.
- Share a short message using the device's native share sheet when available.
- No account, backend, payment, subscription, database or external API required.
- Responsive layout and reduced-motion support.

## Run locally
This is a static site. Open `index.html` in a modern browser, or run a local static server:

```bash
python3 -m http.server 8000
```

Then visit http://localhost:8000.

## Publish free with GitHub Pages
1. Create a new **public** repository on GitHub (for example, `you-are-my-2027`).
2. Upload `index.html`, `style.css`, `script.js`, and `README.md` to the repository root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch **main** and folder **/(root)**, then Save.
6. Wait for GitHub Pages to publish. Your site will be available at `https://YOUR-USERNAME.github.io/REPOSITORY-NAME/`.

## Privacy notes
Photos are read locally in the browser and are not sent to a server. The download feature packages the selected photos into the downloaded HTML file. Anyone who receives that file can view the included photos. Avoid uploading private or sensitive pictures to a public repository. Do not commit personal photos or generated keepsake files to GitHub.

## Important scope
This is a front-end-only project. It does not create a permanent hosted private link for each greeting, store creations online, or send emails. Those features would require a backend or a separate sharing/storage service. The current version keeps the experience free and avoids collecting personal data.

## Customise
- Change text and available wishes/promises in `script.js`.
- Adjust colours and layout in `style.css`.
- Update the title and description in `index.html`.

## Licence
MIT — you may reuse and modify this project. Add your own name and repository details if you publish a fork.
