# SEO implementation

## Site configuration

The verified production host is `https://www.dhruvx.studio/`. `https://dhruvx.studio/` is an apex alias that already redirects with HTTP 308; `https://dhruv10x.vercel.app/` is a secondary production host. The homepage on each alias has a host-specific permanent redirect to the www URL in `next.config.ts`. Canonical metadata, Open Graph URL, JSON-LD IDs, sitemap entry, and robots sitemap reference all use the www URL. The older `dhruvsahoo.vercel.app` URL remains a separate portfolio project.

The canonical origin is defined in `lib/seo.ts`. No `NEXT_PUBLIC_SITE_URL` variable is needed. Do not add the alias URLs to `sameAs`, `hreflang`, or the sitemap: those fields describe different concepts or would create duplicate indexable URLs.

Optional server-side verification variables: `GOOGLE_SITE_VERIFICATION` and `BING_SITE_VERIFICATION`. Add tokens supplied by the respective webmaster tools, then rebuild. No tokens are committed.

## Implemented

- Next.js Metadata API supplies the name-led title, description, author, creator, publisher, robots rules, profile Open Graph tags, and a large X card. The supplied 1280×720 preview image is available as `/og-image.png` and `/twitter-card.png`; each card references the corresponding file at the canonical www origin. The image pixels are unchanged. Existing favicons and font setup remain in place.
- The homepage is the only public content route. It receives a self canonical on the verified www host. Project and writing sections do not get fabricated routes or article markup; all writing items link to external X posts.
- A single JSON-LD graph connects `Person`, `WebSite`, `ProfilePage`, and the project `ItemList`. Project entries are derived from `data/Project.tsx`, and `sameAs` comes from `data/Social.ts`. Ambiguous duplicate project destinations are left out of the affected project schema entries.
- `app/sitemap.ts` lists only the www homepage. `app/robots.ts` allows public crawling, disallows the API path, and points to the www sitemap. No speculative modification dates are emitted.
- Project titles have heading semantics and social links share one data source.

## Source data to review

- `Terminal Readme` repeats the live and GitHub destinations of `GitHub Wrapped` in `data/Project.tsx`. Confirm the correct URLs and update that source; the project card currently inherits those destinations.
- `Wall em` uses its GitHub repository for both live and source links. Confirm whether a separate live URL exists.
- Google/Bing verification tokens and hosted articles are not present in the repository.
- The existing animation components trigger three lint errors (`fall-scene.tsx` and `spider-sense.tsx`); these are unrelated to the SEO changes. The default Turbopack build also failed in this environment while processing the stylesheet, although the webpack production build completed.

## Deployment checklist

1. Deploy and check the homepage canonical, Open Graph URL, JSON-LD IDs, `/sitemap.xml`, and `/robots.txt` on `www.dhruvx.studio`.
2. Verify that apex and `dhruv10x.vercel.app` homepage requests return HTTP 308 to the www URL without a loop. Check the hosting platform's HTTP-to-HTTPS redirect. Preview deployment URLs should not be submitted for indexing.
3. Add search verification tokens if desired, verify the site in Google Search Console and Bing Webmaster Tools, submit `/sitemap.xml`, and inspect the homepage URL in both tools.
4. Correct the ambiguous project destinations in the project data and redeploy. Check the Open Graph and X image previews with each platform's sharing debugger after deployment.
