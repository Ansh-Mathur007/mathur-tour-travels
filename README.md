# Mathur Tour & Travels website

Static website, nine pages. No backend and no build step needed to publish.

## Preview
Open `index.html` in a browser.

## Publish on Cloudflare Pages (preferred)
1. Create a GitHub repository and upload the contents of this folder (`index.html` at the top level).
2. In the Cloudflare dashboard, open Workers & Pages, create a Pages project and connect the repository.
3. Framework preset: None. Build command: leave empty. Output directory: `/`.
4. Deploy, then add your own domain under the project's custom domains.

## Alternative: Netlify
Add a new site from the GitHub repository. Build command: empty. Publish directory: `.`

Check each provider's current terms and free limits. Keep GitHub for the source code; do not use GitHub Pages
as production hosting for this business.

## After you know the live address (required for SEO)
    python3 tools/set-domain.py https://your-real-domain
This adds canonical URLs and social preview images, and writes `sitemap.xml` and `robots.txt`.
Commit and push, then submit the sitemap in Google Search Console and add the website to your Google Business Profile.

## Editing
- Text, trips, vehicle details: edit the HTML files. Header and footer repeat on all eight pages.
- Enquiry number: `assets/site.js`, plus search the HTML for `919893971202` and `98939`.
- Add a service to the contact form: add the option in `contact.html` and a matching rule in `assets/site.js`.
- Gallery: copy a `figure class="shot"` block in `gallery.html`; set `data-cat` to vehicles, travel, transport, experiences or behind.
- Photos: save in `assets/images/` (about 800 px and 1600 px wide, WebP) and update `src`, `srcset`, `data-full`, `alt` and the label.
- Brand colours: `tailwind.config.js`.

## Rebuild the stylesheet (only if you change colours, source.css or add Tailwind classes)
Needs Node.js. Run in this folder:

    npx tailwindcss@3.4.17 -i assets/source.css -o assets/styles.css --minify


## Final release notes
- Enquiry-first wording is used instead of implying instant online booking.
- Chevrolet Tavera was removed from the active fleet and gallery pending availability confirmation.
- Ertiga and Dzire remain listed, with seating/equipment confirmed at enquiry rather than assumed.
- Group itineraries are labelled as samples; customers can register interest for future departures.
- Wedding transport is enquiry-based; vintage car, DJ/groom-entry and SFX remain planned/coming soon.
- Added `privacy-booking.html` explaining WhatsApp enquiry handling and booking confirmation.
- Before launch, verify vehicle photos and details, add the real domain using `tools/set-domain.py`, then publish on Cloudflare Pages or Netlify.


## Motion design update
The hero sections now use animated CSS/SVG scenes instead of vehicle photos. The eight scenes are tailored to Home, Car Rental, Group Trips, Weddings, Wedding SFX, Gallery, About and Contact. Site-wide motion includes scroll reveals, a reading-progress line, subtle hover movement, button sheen and gentle hero animation. All decorative motion respects the visitor's `prefers-reduced-motion` setting.

See `CHANGES.md` for the update summary and checks performed.
