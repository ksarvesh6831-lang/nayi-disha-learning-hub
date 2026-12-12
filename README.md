# Nayi Disha Learning Hub

A lightweight, responsive educational website built with semantic HTML, CSS, and vanilla JavaScript. It has no build step or runtime dependency and can be served from GitHub Pages or Netlify.

## Before publishing

1. Replace the assumed site URL `https://ksarvesh6831-lang.github.io/nayi-disha-learning-hub/` with your final canonical URL in each page's canonical and Open Graph tags, `robots.txt`, and `sitemap.xml`. The repository name, account, and custom domain may differ.
2. Update the brand, content, owner details, copyright year, and response-time language if needed. Confirm that the policy pages accurately describe the actual owner, host, and services before launch.
3. Keep ads disabled during development. The empty `ADSENSE_CLIENT_ID` in `assets/js/ads-config.js` prevents AdSense requests and ad markup from being inserted.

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

After Google approves the site and provides a publisher ID:

1. In `ads.txt`, replace `pub-0000000000000000` with the exact **16-digit publisher ID** from the approved AdSense account. Keep the line in the format `google.com, pub-XXXXXXXXXXXXXXXX, DIRECT, f08c47fec0942fa0` unless Google gives you different account-specific instructions.
2. Verify that `https://YOUR-SITE/ads.txt` returns the updated file as plain text. For a GitHub Pages project site, this should be at the domain root path `/REPOSITORY/ads.txt`; follow the AdSense account's instructions for the site's root.
3. In `assets/js/ads-config.js`, set `ADSENSE_CLIENT_ID` to your actual ID in the format `ca-pub-XXXXXXXXXXXXXXXX` (the `ca-` prefix is required). The script checks the exact 16-digit format and otherwise does nothing.
4. In the HTML, replace each empty `data-slot-id` with the numeric ad unit slot ID created in AdSense. Only containers with a valid slot ID get an `<ins class="adsbygoogle">` element after the official script loads.
5. Deploy and verify the site in AdSense. Ads may take time to appear. Do not click your own ads, place ads over navigation or controls, or suggest that visitors click ads. Add a consent-management solution before serving non-essential cookies or personalized advertising where required by law.

The ad slots are intentionally hidden when no valid publisher ID is configured. Do not publish a placeholder publisher ID as though it were a real account.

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
assets/js/ads-config.js     Disabled-by-default AdSense loader
assets/favicon.svg          Scalable site icon
favicon.ico                 Browser fallback icon
ads.txt                     Publisher relationship declaration
robots.txt                  Crawler rules
sitemap.xml                 Public page sitemap
```
