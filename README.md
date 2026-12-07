# Arabikit

The site for the Arabic-first Laravel packages: laravel-paymob-hmac, laravel-egypt-governorates,
laravel-rtl-starter and laravel-zid.

Static HTML, one file per page, no build step needed to serve it. GitHub Pages serves the
repository root as it is.

## Structure

    /                      Arabic home
    /en/                   English home
    /packages/             Arabic list
    /packages/<slug>/      one Arabic page per package
    /en/packages/...       the English mirror
    /assets/site.css       the whole stylesheet
    /assets/site.js        copy buttons only

Every page carries its own title, description, canonical URL, ar/en hreflang pair and
JSON-LD (WebSite, SoftwareSourceCode, BreadcrumbList). sitemap.xml and robots.txt are at
the root.

## Rebuilding

The HTML is generated so the four package pages cannot drift apart:

    python3 build.py     # writes ./site/

`content.py` holds the package copy in both languages; `strings.py` holds the site-level
strings. Edit those, run build.py, copy `site/` to the repository root.

## Moving to arabikit.dev

1. Register the domain and add a `CNAME` file containing `arabikit.dev`.
2. Change `BASE` in content.py to `https://arabikit.dev` and rebuild, so canonicals,
   hreflang and the sitemap point at the new host.
