# VFSM light design

Prepared 9 December 2026. The owner found the earlier predominantly dark design gloomy and asked for research-informed improvements to reading and attention.

## Direction

Use a light editorial presentation for engineering education and product information. White reading surfaces alternate with a pale blue-gray section background. Navy text provides hierarchy; blue identifies the main action; teal is reserved for the VFSM wordmark, labels, and small engineering illustrations. The original CANova icon remains unchanged. VFSM ENGINEERING remains a large italic text identity.

| Role | Color |
| --- | --- |
| Main reading surface | `#FFFFFF` |
| Alternate section | `#F3F7FB` |
| Main text | `#162E46` |
| Supporting text | `#4A6073` |
| Main action | `#165DCC` |
| Wordmark accent | `#087478` |

The home introduction is shorter and explains what a visitor can do. The illustrative CAN comparison now asks “Which byte changed?” and gives an explicit next action. Its data and waveform remain clearly synthetic. No new product screenshot, hardware photograph, test record, lesson, or performance claim has been invented.

Body copy is at least 16px. Most interaction labels are at least 14px. Longer tables scroll inside their own region on narrow screens instead of shrinking the whole page. There is no autoplay, popup, scrolling lock, or claim that color compels people to read.

## Sources and limits

- IBM Carbon, Color: https://www.carbondesignsystem.com/building-blocks/foundations/color/overview
  Neutral surfaces organize content; blue identifies primary actions. Carbon supports both light and dark themes. It does not claim that one theme is universally superior.
- Piepenbrock, Mayr and Buchner (2014), *Smaller pupil size and better proofreading performance with positive than with negative polarity displays*. https://pubmed.ncbi.nlm.nih.gov/25135324/
  The controlled experiment found better proofreading accuracy and reading rate for dark-on-light text. This is evidence about a specific reading task, not proof of longer website visits, conversion, or an inevitable psychological response to color.
- Nielsen Norman Group, *How Users Read on the Web*: https://www.nngroup.com/articles/how-users-read-on-the-web/
  Their research supports meaningful subheadings, concise paragraphs, scanning, and factual wording. Its historical numerical effects are not forecasts for this site.
- W3C, Contrast Minimum: https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html
  Normal text should reach 4.5:1; qualifying large text 3:1. Automated contrast checks supplement visual review and are not a complete accessibility certification.
- Product and navigation references: https://www.vector.com/en/product/canoe/ and https://kvaser.com/
  Useful patterns include explicit product purposes, accessible technical detail, separate learning resources, and clear routes to demos or support. No competitor assets or copy are reused.

## Verification

Browser review covered the home and product pages on desktop, the product page at tablet width, and all nine pages at mobile width. The mobile menu, synthetic byte comparison, learning filters/search, and product FAQ were exercised. The DOM-based contrast check found no remaining below-threshold text in the checked rendered states; gradients and graphical elements still require visual judgment. There was no page-level horizontal overflow in the checked widths, and all referenced displayed images loaded.

Audience engagement has not been measured. After real lessons and media are added, evaluate whether visitors can identify the site's purpose, find a lesson, and understand CANova's release status. Optimize for useful reading and successful tasks rather than time spent alone.

## Delivery

`dist/theme-light.css` is loaded after `dist/style.css`. The flat GitHub package is `release/VFSM_Light_Design_Update.zip`. It contains website material only. The managed private preview and the user's public GitHub Pages site are separate deployments; the GitHub site updates after the owner uploads and commits this package.
