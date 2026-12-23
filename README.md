# Nayi Disha Learning Hub

A lightweight, responsive educational website built with semantic HTML, CSS, and vanilla JavaScript. It has no build step or runtime dependency and can be served from GitHub Pages or Netlify.

## Before publishing

1. Replace the assumed site URL `https://ksarvesh6831-lang.github.io/nayi-disha-learning-hub/` with your final canonical URL in each page's canonical and Open Graph tags, `robots.txt`, and `sitemap.xml`. The repository name, account, and custom domain may differ.
2. Update the brand, content, owner details, copyright year, and response-time language if needed. Confirm that the policy pages accurately describe the actual owner, host, and services before launch.
3. The AdSense script is in the `<head>` of every page. Include it in any new page you add.

## GitHub repository and Pages

1. Create a GitHub repository (for example, `nayi-disha-learning-hub`) and add these files at the repository root.
2. Push the default branch, usually `main`.
3. The included `.github/workflows/pages.yml` publishes the repository root to GitHub Pages on each push to `main`. GitHub Pages will publish the static files; allow a few minutes for the first deployment.
4. Visit the Pages URL shown in Settings and check navigation, mobile layout, forms, and policy links. If using a project Pages site, the URL is usually `https://OWNER.github.io/REPOSITORY/`; set that exact URL in the canonical tags, `robots.txt`, and sitemap.

## Netlify deployment

1. Import the GitHub repository in Netlify, or deploy the folder using Netlify Drop.
2. Set the publish directory to the repository root. No build command is required.
3. Use the site URL or connect a custom domain, enable HTTPS, and update the canonical/Open Graph URLs, `robots.txt`, and `sitemap.xml` to match.

## Google Search Console

1. Add the final domain or URL-prefix property in [Google Search Console](https://search.google.com/search-console).
2. Complete Google's ownership verification (DNS TXT is recommended for a domain property; HTML verification is another option).
3. After the site is live, submit `https://YOUR-SITE/sitemap.xml` under **Sitemaps**. Inspect the home page and representative pages, and resolve indexing or mobile usability issues shown in Search Console.

## AdSense setup and `ads.txt`

AdSense approval is decided by Google and cannot be guaranteed by a template. Publish useful, original content first; make the site easy to navigate; ensure the privacy policy and contact information are accurate; and apply through the official [Google AdSense](https://adsense.google.com/) account for the live site.

The site uses publisher ID `ca-pub-3375629646664465`:

1. The AdSense script is in the `<head>` of every HTML page. It verifies the site and serves Auto ads once Google approves the site and Auto ads are switched on in AdSense.
2. `ads.txt` must contain the line for the same publisher ID. Verify that `https://YOUR-SITE/ads.txt` returns it as plain text at the root of the domain.
3. Optional manual ad units: create a display ad unit in AdSense and put its numeric slot ID in an empty `data-slot-id` in the HTML. `assets/js/ads-config.js` fills only containers with a valid slot ID; the others stay hidden.
4. If the publisher ID changes, update the script tag and the `google-adsense-account` meta tag in every page, `ads.txt`, and `ADSENSE_CLIENT_ID` in `assets/js/ads-config.js`.
5. Do not click your own ads, place ads over navigation or controls, or suggest that visitors click ads. Set up a consent message (AdSense **Privacy & messaging**) where required by law.

## Contact form behavior

The static contact form uses browser validation and opens the visitor's default email application with a prepared message addressed to `chauhanji07043@gmail.com`. It does not transmit or store form data itself. A backend or trusted form service would be needed for direct website submissions.

## Project structure

```text
index.html                 Home
courses.html                Searchable learning tracks
guides.html                 Category-based guide library
article.html                Long-form article detail
about.html                  Mission and editorial standards
contact.html                Validated email fallback form
privacy-policy.html         Privacy and advertising disclosure
terms.html                  Terms of use
disclaimer.html             Educational and external-link disclaimer
assets/css/site.css         Responsive site styling
assets/js/site.js           Menu, filters, and contact form
assets/js/ads-config.js     Fills manual AdSense ad slots
assets/favicon.svg          Scalable site icon
favicon.ico                 Browser fallback icon
ads.txt                     Publisher relationship declaration
robots.txt                  Crawler rules
sitemap.xml                 Public page sitemap
```
