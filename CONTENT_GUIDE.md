# Updating VFSM website content

The website uses plain HTML, CSS, and JavaScript. All displayed content is English. In the export ZIP, paths below are relative to its root. In the managed preview source, they are inside `dist/`.

## LinkedIn learning resources

Edit the `resources` array in `en.js`. Add one entry for each approved public lesson link:

```js
{
  id: 'unique-lesson-slug',
  title: 'The exact English lesson title',
  category: 'Functional safety',
  type: 'LinkedIn post',
  description: 'A short accurate summary of the lesson.',
  url: 'https://www.linkedin.com/…',
  art: 'observe'
}
```

Replace the example URL with the full real lesson URL. Supported categories are `Functional safety`, `ASIL & HARA`, and `CAN / CAN FD`. Each item opens on its original platform. The current link points to the group, not to a fabricated individual lesson. Do not upload the private book or member documents.

## Original CANova branding

Place provided assets beside `index.html` using simple filenames, and update `brand` in `en.js`:

```js
canovaLogo: 'canova-logo.png',
canovaIcon: 'canova-icon.png',
productImage: 'canova-hardware.webp',
productImageAlt: 'CANova single-channel USB-to-CAN interface in its enclosure'
```

VFSM ENGINEERING is styled as text using the bundled Open Sans Extra Bold Italic font. The original image emblem is not displayed. The supplied CANova app icon is `canova-app-icon.webp`; `brand.canovaIcon` points to it. The separate `canovaLogo` wordmark and `productImage` fields remain empty. The CANova page currently shows the app icon, not a hardware photograph.

## Videos

Add an item to `videos` in `en.js`. Use a public source link for longer videos, or a small MP4 file beside `index.html`:

```js
{
  title: 'Exact demonstration title',
  category: 'Bench demonstration',
  description: 'What the clip actually demonstrates and its relevant conditions.',
  src: '',
  url: 'https://www.linkedin.com/…',
  poster: 'demo-poster.webp'
}
```

Use `src: 'demo.mp4'` for native playback. Empty arrays show explicit unpublished-media placeholders, never a fake playable demo.

## Gallery

Add entries to `gallery` in `en.js`:

```js
{
  title: 'Exact image title',
  category: 'Hardware',
  src: 'product-front.webp',
  alt: 'Specific accessible description of the image',
  caption: 'Accurate context, with test conditions where relevant.'
}
```

Categories are `Hardware`, `Software`, and `Test bench`. Selecting an image opens an accessible native dialog; Escape closes it.

## Contact

Set `brand.contactEmail` only when the official group contact address is confirmed. Until then, the About page links to the supplied LinkedIn group and GitHub profile. There is no nonfunctional contact form or fabricated email.

## Claims and evidence

- Product status remains pre-release until the owner confirms a change.
- Record exact logging format names and import/replay support only after verification against the final build.
- Keep edition differences labeled as planned until packaging is final.
- Publish a throughput number only alongside the setup, frame type and length, both relevant bitrates, duration, counts/errors, and recorded evidence.
- Do not claim precise time alignment for independent recordings.
- Keep the illustrative UI and signals labeled as synthetic, and replace them with actual evidence only when supplied and identified.
- The ASIL dashboard is in development, not a working or validated assessment tool on this website.

## Source boundaries

The repo is the public-facing website. Do not copy application source, firmware, credentials, internal logs, private training books, or member/certificate records into it. A Git ignore file is not a substitute for reviewing what you upload.
