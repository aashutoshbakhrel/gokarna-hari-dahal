# Gokarna Hari Dahal — Vedic Astrology Website

A responsive, bilingual (English/Nepali) static website. It uses plain HTML, CSS and JavaScript, so it can be hosted free on Cloudflare Pages or GitHub Pages.

## Preview locally

1. Extract the ZIP.
2. Open the `gokarna-hari-dahal-site` folder.
3. Double-click `index.html` to preview in a browser. No build command is required.

For a local web server, open a terminal in this folder and run:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Before publishing — important edits

1. Replace `assets/portrait.jpg` with the astrologer's portrait.
2. Replace `assets/award-photo.jpg` with the genuine photograph of the Nepal Jyotish Parishad award presentation.
3. Edit `WHATSAPP_NUMBER` and `PHONE_NUMBER` at the top of `script.js` with the real contact numbers.
4. Review the biography, award wording, and service descriptions in `index.html` for accuracy.
5. The three Nepali-name testimonials are clearly marked as sample placeholders. They are not genuine client reviews. Replace them with real, permissioned feedback or remove the section before making the site public.
6. Update the page title, description, and footer details if needed.

## Deploy to Cloudflare Pages

1. Create a GitHub repository and upload the contents of this folder (the `index.html`, `styles.css`, `script.js`, `assets` folder and this README).
2. In Cloudflare, open **Workers & Pages → Create → Pages → Connect to Git**.
3. Select the repository. Choose **None** as the framework preset, leave the build command empty, and set the build output directory to `/`.
4. Deploy. Cloudflare will provide a temporary `*.pages.dev` address.
5. In the Pages project, open **Custom domains → Set up a domain** and enter the exact approved `.com.np` domain. Follow the DNS instructions Cloudflare shows.

If your domain is already using Cloudflare nameservers, verify the DNS records shown in the dashboard rather than adding guessed records. HTTPS is provisioned by Cloudflare after domain verification.

## Notes

- Google Fonts are loaded online; system fallback fonts are included.
- This is a static informational site. It does not yet have a booking database, payment system, admin panel, or live horoscope calculation engine.
