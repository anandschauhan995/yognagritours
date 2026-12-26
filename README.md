# Yognagri Tours & Travels — website

A responsive, single-page business website for tours, taxi/outstation trips and scooter & bike rental.
Plain HTML, CSS and JavaScript, so it can be hosted anywhere (no build step).

## Files

- `index.html` — all page content and sections
- `css/style.css` — design system (colours, type, layout, responsive rules)
- `js/main.js` — mobile menu, scroll effects, booking form (opens WhatsApp with the enquiry filled in)

## Before going live, replace these placeholders

| What | Where |
| --- | --- |
| Phone number (`+91 XXXXX XXXXX`, `tel:` links) | `index.html` (header, quick strip, contact, footer, mobile bar) |
| WhatsApp number (`91XXXXXXXXXX`) | `index.html` (`wa.me` links) and `WHATSAPP_NUMBER` in `js/main.js` |
| Email (`hello@example.com`) | `index.html` (contact and footer) |
| Address / counter location | `index.html` (contact list) |
| Opening hours | `index.html` (contact list) |
| Tour and rental prices | `index.html` (`.price` blocks) |
| Vehicle models and specs | `index.html` (rental section) |
| Cancellation policy and FAQ answers | `index.html` (FAQ section) |

Prices shown are starting rates for illustration. Confirm them before publishing.

## Images

The site uses SVG illustrations and gradients so it loads fast without photos. To use real photos,
add them to an `images/` folder and swap the `.tour-img` and `.rental-img` blocks for `<img>` tags.

## Deploy

Upload the folder to any static host, for example Hostinger:

```bash
hostinger up . --domain yourdomain.com --format json
```
