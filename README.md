# TangibleTravel Landing Page

**URL:** [travel.tangible.fyi](https://travel.tangible.fyi)

A premium, single-page landing page for TangibleTravel — Everett Gross's points & miles travel consulting business.

---

## File Structure

```
├── index.html     — Complete markup (semantic HTML5)
├── styles.css     — All styles + design tokens as CSS custom properties
├── main.js        — Scroll animations, form handling, interactivity
└── README.md      — This file
```

No build step required. These files deploy directly as static assets.

---

## Deploy to Cloudflare Pages

### Option A: Git (recommended)

1. Push this directory to a GitHub or GitLab repository.
2. In the [Cloudflare dashboard](https://dash.cloudflare.com), go to **Workers & Pages → Create → Pages → Connect to Git**.
3. Select the repository.
4. Build settings:
   - **Build command:** *(leave empty)*
   - **Build output directory:** `/` (or `.`)
5. Deploy. Cloudflare will serve the static files directly.
6. Add the custom domain `travel.tangible.fyi` under **Custom domains** in the Pages project settings. Since `tangible.fyi` is already on Cloudflare DNS, the CNAME record will be created automatically.

### Option B: Direct Upload

1. In the Cloudflare dashboard, go to **Workers & Pages → Create → Pages → Upload assets**.
2. Name the project (e.g. `tangibletravel-landing`).
3. Drag and drop `index.html`, `styles.css`, and `main.js` (plus any images).
4. Deploy, then add the custom domain as above.

---

## Setting Up the Form (Formspree)

The interest form submits via [Formspree](https://formspree.io), a zero-backend form handler.

### Steps

1. Go to [formspree.io](https://formspree.io) and create a free account.
2. Create a new form. Formspree will give you an endpoint URL like:
   ```
   https://formspree.io/f/xyzabc12
   ```
3. Open `main.js` and find this line near the top of the form handling section:
   ```js
   var FORMSPREE_URL = 'https://formspree.io/f/YOUR_FORM_ID';
   ```
4. Replace `YOUR_FORM_ID` with your actual form ID.
5. Redeploy.

### What to expect

- Form submissions will appear in your Formspree dashboard.
- You'll receive email notifications for each submission.
- Fields sent: `name`, `email`, `message` (travel goals).

---

## Swapping in Real Images

### Hero Background Image

The hero section has a placeholder background div. To add a real image:

1. Prepare your image in multiple sizes:
   - `hero-750w.webp` — 750px wide (mobile)
   - `hero-1200w.webp` — 1200px wide (tablet)
   - `hero-2400w.webp` — 2400px wide (desktop)
   - `hero-1200w.jpg` — JPEG fallback

2. In `index.html`, find the hero background area and replace the placeholder `<div>` with:

   ```html
   <picture>
     <source
       type="image/webp"
       srcset="hero-750w.webp 750w, hero-1200w.webp 1200w, hero-2400w.webp 2400w"
       sizes="100vw"
     >
     <img
       class="tt-hero__bg-image"
       src="hero-1200w.jpg"
       alt=""
       aria-hidden="true"
       loading="eager"
     >
   </picture>
   ```

3. Uncomment the preload link in `<head>`:
   ```html
   <link rel="preload" as="image" href="hero-750w.webp" type="image/webp">
   ```

### Image Art Direction

Suggested stock photo search terms:
- "golden hour architecture travel editorial"
- "luxury hotel lobby natural light warm"
- "aerial view coastal town sunset editorial"
- "japanese ryokan interior warm light"

The image should feel editorial, not stock. Natural light, warm tones, architecture or landscapes — never people posing.

---

## Open Graph Image

Create or generate a `og-image.jpg` (1200×630px) for social sharing previews. Place it in the root directory and the `<meta>` tag in `index.html` will reference it automatically.

---

## Design System

All design tokens are implemented as CSS custom properties in `styles.css`. The full design system documentation is in `tangibletravel-design-system.md`.

Key tokens:
- Colors: `--color-navy`, `--color-ivory`, `--color-gold`, `--color-slate`, `--color-stone`, `--color-charcoal`
- Typography: `--font-display` (Playfair Display), `--font-body` (Inter)
- Spacing: `--space-1` (4px) through `--space-10` (128px)
- Shadows: `--shadow-xs` through `--shadow-xl`
- Motion: `--duration-fast` (200ms) through `--duration-gentle` (800ms)

---

## Accessibility

- Meets WCAG AA contrast requirements on all text
- Full keyboard navigation with visible focus rings
- Screen reader labels on all interactive elements
- `prefers-reduced-motion` respected for all animations
- Skip link for keyboard users
- Semantic HTML5 landmarks (`<header>`, `<main>`, `<section>`, `<footer>`)

---

## Lighthouse Targets

| Category       | Target |
|----------------|--------|
| Performance    | 95+    |
| Accessibility  | 95+    |
| Best Practices | 95+    |
| SEO            | 95+    |

*Note: Performance score depends on image optimization. Replace placeholder backgrounds with properly sized WebP images for best results.*
