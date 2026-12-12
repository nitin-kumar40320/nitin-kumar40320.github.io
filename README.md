# Nitin's personal website

A GitHub Pages-ready website using plain HTML, CSS, and JavaScript. No build, installation, framework, or paid hosting is needed. The tabs are Home, Cooking, Drawing, Quote bank, and **Storybook**. Storybook leaves room for prose, comics, or manga without committing to one format.

## Folder guide

```text
personal_website/
  index.html               Page shell
  content.js               Edit your text, CV link, and gallery entries here
  script.js                Displays your content; normally leave unchanged
  styles.css               Colors, fonts, and layout
  .nojekyll                Plain static hosting on GitHub Pages
  .gitignore               Excludes local-only files when using Git
  README.md                This guide
  assets/
    phoenix.svg / .png     Bird artwork
    favicon.svg / .png     Bird with nk on the right
    images/
      profile/             Chest-up and full-body homepage photos
      cooking/             Cooking photos
      drawing/             Sketches and drawings
      quotes/              Images for Quote bank
      storybook/           Comic panels, manga pages, or chapter illustrations
      misc/                Other images; includes the unused river photograph
```

The small `.gitkeep` files keep empty image folders in Git. Leave them alone or delete one after adding real images. Dropping an image into a folder does **not** display it automatically: add its path to `content.js` as shown below. This lets you choose captions and display order.

## Preview locally

Double-click `index.html` to open it in a browser. Or, from this directory, run:

```bash
python3 -m http.server 8000 --bind 127.0.0.1
```

Open <http://localhost:8000>. Save edits and refresh the browser. The preview server is not your public hosting; GitHub Pages is.

## Upload the entire directory and host it for free

### 1. Create an empty public GitHub repository

Sign in to the GitHub account you want to use. Create a **public** repository named **`YOUR-USERNAME.github.io`**, replacing `YOUR-USERNAME` with your actual account name. Do **not** initialize it with a README, license, or gitignore: this folder already contains its files.

For example, if you use the personal account linked from this website, `nitin-kumar40320`, the repository name is `nitin-kumar40320.github.io`, and the final address is `https://nitin-kumar40320.github.io/`.

### 2. Upload this directory with Git (recommended)

Open a terminal and run these commands. Replace **both** occurrences of `YOUR-USERNAME` in the remote URL before running that command:

```bash
cd /home/t-nitinkumar/personal_website
git init -b main
git add .
git status --short
git commit -m "Publish personal website"
git remote add origin https://github.com/YOUR-USERNAME/YOUR-USERNAME.github.io.git
git push -u origin main
```

Review `git status --short` before committing: it lists exactly what will be uploaded. `git add .` includes subdirectories and hidden files, including `.nojekyll` and the image-folder placeholders. The local `personal_website` folder itself does not become an extra directory on GitHub: **`index.html` must appear directly in the repository root**.

Git may ask you to configure your commit name/email or sign in. Use the GitHub account that owns this repository. For HTTPS authentication, use a configured credential manager or a personal access token if prompted; a GitHub account password is not accepted. Never paste credentials into source files or the remote URL.

**Prefer the GitHub website instead?** On the empty repository page, choose **uploading an existing file** (or **Add file → Upload files** later). Drag the **contents** of this folder, including `assets`, into the upload area and commit them to `main`. Do not upload one enclosing `personal_website` folder or a ZIP. Make sure `.nojekyll` is included; hidden `.gitkeep` files may also need to be selected to preserve empty folders. Git is the more reliable option for uploading the entire tree. Browser uploads do not honor `.gitignore`, so manually exclude local-only files.

### 3. Turn on GitHub Pages

Open the repository on GitHub:

1. **Settings → Pages**.
2. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
3. Select **main** and **/ (root)**, then **Save**.
4. Wait for deployment. Check the repository's **Actions** tab if needed. The Pages settings page will show the live URL when ready.

Your site is then available at **`https://YOUR-USERNAME.github.io/`**, with free hosting and HTTPS. No custom domain or paid plan is needed for this public repository. If the repository is instead named `personal_website`, the address is `https://YOUR-USERNAME.github.io/personal_website/`. Relative asset paths and hash navigation work with either address without configuration changes.

This folder is prepared for hosting but has **not** been pushed or published automatically. GitHub's [Pages setup guide](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site) has the current settings instructions.

### 4. Publish later changes

When editing locally, save changes and run:

```bash
git add .
git diff --cached --stat
git commit -m "Update website content"
git push
```

Pages republishes automatically after the push. You can also edit `content.js` using GitHub's pencil button and **Commit changes**, and upload new images directly into the right image directory. If you also work locally, run `git pull --ff-only` before making local edits after an online change. If a favicon or image looks old after publishing, try a hard refresh or reopen the tab.

**Privacy:** everything committed to a public repository, including images and any publicly shared CV link, is public. Do not add private drafts, credentials, or personal documents you do not want online. You may keep local-only drafts in `_local/`; `.gitignore` excludes that folder from Git uploads. A file already committed is not made private just by adding it to `.gitignore`.

## Add your Google Drive CV link

Upload the PDF to Google Drive. In Drive, choose **Share → General access → Anyone with the link → Viewer**, then **Copy link**. Test it in a private/incognito window so visitors will not need your login.

Near the top of `content.js`, replace the empty value:

```js
cvUrl: "https://drive.google.com/file/d/YOUR-FILE-ID/view?usp=sharing",
```

Use the normal **viewing** link, not an editing or forced-download link. **View CV** then appears in the header and opens the shared document in a new tab. Until you add an HTTPS/HTTP URL, the button stays hidden rather than pointing to a missing file. You do not need a PDF in this repository. Updating the Drive document does not automatically update the research text on the homepage.

## Everyday edits

Most changes happen in **`content.js`**. Change text inside quotes, keeping commas and brackets. Comments beginning with `//` are instructions and are not displayed.

| To change | Edit |
| --- | --- |
| Bio, education, social links | The first part of `content.js` |
| Research, internships, papers, teaching | The corresponding lists |
| A tab's introduction | Its `note` |
| Cooking or drawing photos | Its `entries` inside `galleries` |
| Quotes or quote images | `quoteBank.entries` |
| Comic pages or prose chapters | `story.entries` |
| CV viewing link | `cvUrl` |
| Colors, spacing, fonts | `styles.css` |

### Cooking and drawing: add a photo

Put the photo into the matching directory, then add an entry in the matching gallery. For example, replace Cooking's `entries: []` with:

```js
entries: [
  {
    image: "assets/images/cooking/sunday-pasta.jpg",
    alt: "A bowl of homemade pasta with tomato sauce",
    title: "Sunday pasta",
    date: "2026-12-06",
    caption: "The short note everyone sees.",
    story: "A longer story, hidden until Read the story is clicked.\n\nAnother paragraph."
  },
  {
    image: "assets/images/cooking/another-dish.jpg",
    alt: "Describe this photograph"
  }
]
```

For drawings, use `assets/images/drawing/your-filename.jpg` in the Drawing gallery. `image` and `alt` are required for an image entry; title, date, caption, and story are optional. Captions stay visible; longer stories expand on request. Click an image to enlarge it, then use Close or Escape. Entries appear in the order you list them.

Use JPG, PNG, WebP, or SVG and simple lowercase filenames with hyphens. Aim for under 1 MB per photo. Paths and filenames are case-sensitive on GitHub Pages. Use `YYYY-MM-DD` dates or plain text such as `December 2026`. Use `\n\n` between paragraphs, and `\"` for a quotation mark inside double-quoted text. Text is plain text, not HTML.

### Quote bank: text, images, or both

Add entries in `quoteBank.entries`:

```js
entries: [
  {
    text: "A thought I want to remember.",
    author: "Nitin Kumar",
    source: "Notebook",
    date: "2026-12-06"
  },
  {
    image: "assets/images/quotes/my-quote.jpg",
    alt: "Write the words in the quote image here",
    author: "The author"
  }
]
```

An entry needs `text`, or `image` plus `alt`, or both. Author, source, and date are optional. Images open in the same viewer as the galleries.

### Storybook: panels, illustrated pages, or prose

Keep images in `assets/images/storybook/`. Add them in reading order in `story.entries`:

```js
entries: [
  {
    image: "assets/images/storybook/page-001.jpg",
    alt: "Describe the action and include important dialogue",
    title: "Chapter 1 · Page 1",
    caption: "An optional short note."
  },
  {
    title: "A prose chapter",
    caption: "The opening lines everyone sees.",
    story: "The rest of the chapter appears when expanded.\n\nAnother paragraph."
  }
]
```

Images are optional for text-only chapters. The tab name and introduction are editable in `story`. Its shareable link remains `#story`, so old links keep working.

Empty galleries show a small coming-soon note instead of sample content. The site uses no analytics, cookies, external fonts, or third-party scripts.
