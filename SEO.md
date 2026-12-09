# SEO implementation

## Site configuration

Set `NEXT_PUBLIC_SITE_URL` to the confirmed, HTTPS production origin, for example the site's actual deployed domain. Use the origin only, without a path, query or fragment. This repository does not identify the current site's production domain; the older `dhruvsahoo.vercel.app` URL is listed as a separate portfolio project and is not used as this site's canonical URL.

Without a valid `NEXT_PUBLIC_SITE_URL`, the page renders with `noindex`, the sitemap is empty, and canonical and absolute JSON-LD entity IDs are omitted. Set the variable in the deployment environment and rebuild before requesting indexing. This also prevents preview deployments without the variable from competing with the production URL. Do not set the variable on preview deployments.

Optional server-side verification variables: `GOOGLE_SITE_VERIFICATION` and `BING_SITE_VERIFICATION`. Add tokens supplied by the respective webmaster tools, then rebuild. No tokens are committed.

## Implemented

- Next.js Metadata API supplies the name-led title, description, author, creator, publisher, robots rules, profile Open Graph tags, and a summary X card. Existing favicons and font setup remain in place. No dedicated social preview image exists.
- The homepage is the only public content route. It receives a self canonical when the production URL is set. Project and writing sections do not get fabricated routes or article markup; all writing items link to external X posts.
- A single JSON-LD graph connects `Person`, `WebSite`, `ProfilePage`, and the project `ItemList`. Project entries are derived from `data/Project.tsx`, and `sameAs` comes from `data/Social.ts`. Ambiguous duplicate project destinations are left out of the affected project schema entries.
- `app/sitemap.ts` lists only the homepage. `app/robots.ts` allows public crawling, disallows the API path, and points to the sitemap when a canonical origin is set. No speculative modification dates are emitted.
- Project titles have heading semantics and social links share one data source.

## Source data to review

- `Terminal Readme` repeats the live and GitHub destinations of `GitHub Wrapped` in `data/Project.tsx`. Confirm the correct URLs and update that source; the project card currently inherits those destinations.
- `Wall em` uses its GitHub repository for both live and source links. Confirm whether a separate live URL exists.
- No current-site production URL, Google/Bing verification tokens, dedicated social preview image, or hosted articles are present in the repository.
- The existing animation components trigger three lint errors (`fall-scene.tsx` and `spider-sense.tsx`); these are unrelated to the SEO changes. The default Turbopack build also failed in this environment while processing the stylesheet, although the webpack production build completed.

## Deployment checklist

1. Set `NEXT_PUBLIC_SITE_URL` to the verified final HTTPS domain, rebuild, and check the homepage canonical, Open Graph URL, JSON-LD IDs, `/sitemap.xml`, and `/robots.txt` on that domain.
2. Configure the hosting platform's HTTP-to-HTTPS and preferred-host redirects after deciding the production host. Check that preview deployments do not set the canonical origin.
3. Add search verification tokens if desired, verify the site in Google Search Console and Bing Webmaster Tools, submit `/sitemap.xml`, and inspect the homepage URL in both tools.
4. Correct the ambiguous project destinations in the project data and redeploy. Optionally add a purpose-made social preview image in a separate asset task.
