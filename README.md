# EvoAAI 2027 — website

Evolutionary Optimization for Agentic AI · Special Session at IEEE CEC 2027

- Conference: 25–28 July 2027, Edinburgh, Scotland, United Kingdom
- Full paper submission deadline: 28 February 2027
- Session ID: EDAS #1571372071
- Site: https://rdatta-ai.github.io/evoaai2027/
- Submission: https://edas.info/N35695
- Conference: https://ieeecec.org/2027

## 1. Files

```text
index.html                     All content and SEO metadata
style.css                      Design, responsive layout, print and accessibility styles
script.js                      Optional mobile navigation only
.nojekyll                      Empty file for direct static GitHub Pages publishing
assets/mark.svg                Original session mark and browser favicon
assets/evolution-network.svg   Original conceptual agent-network illustration
README.md                      This guide
```

No packages, Node.js, npm, frameworks, external fonts, analytics, database, build step or backend are needed. All paths to local files are relative to `index.html`, including the background artwork in `style.css`. Do not change the folder structure. The SVG illustration is conceptual, not research data or official conference branding.

## 2. Preview locally

Extract the ZIP and double-click `index.html` in your browser. If you prefer to edit the code, open the folder in VS Code. Save each change and refresh your browser. The site remains readable with JavaScript disabled. External links require an internet connection.

## 3. Publish or update using GitHub Pages

If your website is already published, replace the corresponding files with this version and keep the current Pages settings. Otherwise:

1. Sign in to GitHub as `rdatta-ai` and create a public repository named `evoaai2027` at https://github.com/new. If it already exists, open https://github.com/rdatta-ai/evoaai2027 instead.
2. On the repository's **Code** tab, choose **Add file → Upload files** (or the upload link in an empty repository). Extract the ZIP first; upload the files and `assets/` folder, not the ZIP or an outer folder. If the browser cannot upload a folder, use **Add file → Create new file**, enter `assets/mark.svg` or `assets/evolution-network.svg`, and paste the corresponding SVG source.
3. Confirm that `index.html`, `style.css`, `script.js`, `README.md`, and `assets/` appear at the repository root. Commit the changes to `main` (or the selected publishing branch).
4. If `.nojekyll` was hidden or omitted during the upload, create it using **Add file → Create new file**. Enter `.nojekyll` as the filename and commit. Its presence tells GitHub Pages to serve the static files directly.
5. Go to **Settings → Pages** (https://github.com/rdatta-ai/evoaai2027/settings/pages). Under **Build and deployment**, select **Deploy from a branch**, choose `main` and `/(root)`, then click **Save**. If the repository uses a different default branch, select that branch instead.
6. Check the deployment status in **Actions** or **Settings → Pages**. After a successful deployment, visit https://rdatta-ai.github.io/evoaai2027/. Enable HTTPS if needed. No custom Actions workflow or additional configuration is required for this static site.

Official GitHub instructions: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## 4. Update the site later

All content is in `index.html`; use the comments to locate sections. You can edit through GitHub's pencil icon and commit, or upload replacement files. Confirm new information before publication.

### Organisers and contact

Find `ORGANISERS:` or `ADD CONFIRMED ORGANISER CARDS HERE`. Duplicate one complete `<article class="organiser-card">` block and change the initials, name, affiliation, location and profile URLs. Update the accessible `aria-label` on profile links too. The grid adapts automatically. If you have permission to publish a photograph, place it in `assets/` and replace the initials block with `<img class="organiser-photo" src="assets/filename.jpg" width="76" height="76" alt="" loading="lazy">`. The adjacent name identifies the person; an empty alt avoids repetition for an ordinary headshot. Remove unconfirmed or unused links rather than adding fake profile URLs.

Search `CONTACT:` and `rituparna.datta@cognizant.com` to update the visible email and both `mailto:` links together. Keep the contact name consistent.

### Dates and Call for Papers

Search for every instance of `28 February 2027` and `2027-02-28` in `index.html` to change the full-paper deadline. Also update the `FEB`/`28` date tile and metadata. The hero, Call for Papers and Important Dates are kept in sync manually; do not change only one location. For conference dates, update `25–28 July 2027`, the date card's start/end `<time>` elements, the `JUL`/`25–28` tile, conference banner and metadata.

Search for `CALL FOR PAPERS:` or `id="call-for-papers"` to revise the instructions. Check the exact EDAS research topic label and session ID before changing them. Replace every instance of the EDAS or conference URL if those links change.

The organiser-only website submission deadline of 10 January 2027 is intentionally not a public author deadline. No acceptance-notification or camera-ready date has been added.

### Topics and visual design

Find `TOPICS:` in `index.html`. Each `<li class="topic-card">` contains a category label and the complete research topic. The layout adapts to the number of topics. Maintain consistency with the approved proposal. The main design tokens (navy, teal, cyan, text and background colours), font families and widths are at the top of `style.css`. Preserve adequate contrast and visible keyboard focus when changing colours.

## 5. Launch checklist

- [ ] All source files are at the repository root, and SVG files are inside `assets/`.
- [ ] GitHub Pages deployed successfully from the intended branch and folder.
- [ ] Public site opens at https://rdatta-ai.github.io/evoaai2027/ via HTTPS.
- [ ] Title, organiser information, contact, dates and EDAS session ID match the confirmed information.
- [ ] All Submit Paper links point to https://edas.info/N35695; after signing in, verify the special session can be selected by its supplied title and ID.
- [ ] Conference and organiser profile links open correctly.
- [ ] On mobile, the deadline and submit button are prominent, menu works, and no horizontal scrolling is needed.
- [ ] Tab, Enter and Escape work for navigation; skip link and focus indicator are visible.
- [ ] Send the final live URL to the special session chairs by the organiser deadline of 10 January 2027.

## 6. Content and verification

The 3 description paragraphs and 16 topics match `EvoAAI_CEC2027_Special_Session_Proposal(1).docx`. Both organiser names, profile links and primary contact follow the proposal; Dr. Datta's designation is Research Scientist 3 per the later instruction. The related organising experience section and the earlier accepted-session phrase have been removed. No NEAT-specific wording or additional dates have been added.

The official conference website and its call for papers confirm the conference dates and full paper deadline. The EDAS URL matches the official conference submission link. The official call for special sessions confirms that papers follow the regular conference review process. The special session ID and EDAS topic selection are retained as supplied by the organiser; signed-in EDAS access was not available for independent verification.

Local source integrity, relative paths, responsive browser previews, keyboard navigation and no-JavaScript fallback were checked. Browser testing used a self-contained preview embedding the same code and SVG assets because direct file/URL navigation was restricted. This is not a formal accessibility certification or a live deployment. Verify the public site and signed-in submission flow after publishing.
