# Skip Media Hub — Website

Black & sky-blue portfolio + business website. Plain HTML / CSS / JS — no build step,
no monthly fees, works on any host.

```
index.html            Home page (hero, showreel, services, packages, clients, FAQ, contact)
work.html             Full portfolio, sorted by category (each category has its own link)
assets/js/config.js   ✏️  ALL your content: videos, categories, prices, clients, FAQ, contact
assets/js/main.js     Site engine (no need to edit)
assets/css/style.css  Design (colours are at the top under :root)
assets/img/           Favicon / images
assets/videos/        Put your own .mp4 files here
```

---

## 1. Add a new video  (புதிய வீடியோ சேர்க்க)

Open `assets/js/config.js`, find `videos: [`, copy one block and change it:

```js
{
  id: "wedding-teaser-2026",          // unique, no spaces
  title: "Wedding Teaser",
  client: "Client name",               // or ""
  categories: ["reels", "storytelling"],
  type: "file",                        // file | youtube | drive | vimeo | instagram
  src: "assets/videos/wedding-teaser.mp4",
  ratio: "9:16",                       // 9:16 | 16:9 | 1:1 | 4:5
  duration: "0:45",
  tags: ["Teaser", "Color grade"],
  description: "One line about the edit.",
  featured: true,                      // true = also on the home page
},
```

- **YouTube** → `type: "youtube"`, `src: "VIDEO_ID"` (the part after `v=` or `/shorts/`)
- **Google Drive** → `type: "drive"`, `src: "FILE_ID"` — set sharing to *Anyone with the link*
- **Instagram** → `type: "instagram"`, `src: "https://www.instagram.com/reel/XXXX/"` + add a `poster` image
- New category? Add it to `categories:` — it appears automatically once it has a video.

வீடியோவை `assets/videos/` folder-ல போட்டு, config.js-ல ஒரு block copy பண்ணி மாத்துங்க. Save பண்ணி page refresh பண்ணா போதும்.

## 2. Share a category with a client  (கிளையண்டுக்கு லிங்க் அனுப்ப)

Every category has its own link:

```
https://www.skipmediahub.com/work.html?c=reels
https://www.skipmediahub.com/work.html?c=ads
https://www.skipmediahub.com/work.html?c=talking-head
https://www.skipmediahub.com/work.html?c=motion
https://www.skipmediahub.com/work.html?c=ai-vfx
https://www.skipmediahub.com/work.html?c=storytelling
https://www.skipmediahub.com/work.html?c=youtube
```

Or open the Work page → pick a category → **Share** → *Copy link* / *Send on WhatsApp*.
Inside any video, **Copy link to this video** gives a link that opens straight to that one video.

## 3. Video tips

Videos are in `assets/videos/` (compressed 720p, web-ready) with cover images in
`assets/img/posters/`. Keep new videos under ~10–15 MB and add a `poster` jpg for the fastest loading.

## 4. Things to fill in (✏️ in config.js)

- `testimonials` — real quotes from clients (section stays hidden until you add one)
- `stats` — keep the numbers honest and update them as you grow
- `faq` — check the answers match how you work

## 5. Put it online

Any static host works:

- **Netlify** — drag this whole folder onto https://app.netlify.com/drop
- **Vercel / Cloudflare Pages / GitHub Pages** — upload the folder
- **Your current host** — replace the old files with these

Then point `skipmediahub.com` to it. `robots.txt` and `sitemap.xml` are already included.

## Preview on your computer

Double-click `index.html`, or for the full experience run a tiny local server in this folder:

```
python -m http.server 5173
```

and open http://localhost:5173
