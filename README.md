# Arabikit

The site for the Arabic-first Laravel packages: laravel-paymob-hmac,
laravel-egypt-governorates, laravel-rtl-starter and laravel-zid.

Static HTML. GitHub Pages serves this repository root as it is; there is no build
step to run and no dependency to install.

## Structure

    /                      Arabic home
    /en/                   English home
    /packages/             Arabic list
    /packages/<slug>/      one Arabic page per package
    /en/packages/...       the English mirror
    /assets/site.css       the whole stylesheet
    /assets/site.js        copy buttons only

Every page carries its own title, description, canonical URL, an ar/en hreflang
pair and JSON-LD (WebSite, SoftwareSourceCode, BreadcrumbList). sitemap.xml and
robots.txt sit at the root.

## Editing

Edit the HTML directly. Keep these in step when a package changes:

- the title and description in `<head>`, in both languages
- the install command, the examples and the Limits block on the package page
- sitemap.xml if a page is added or removed

## Moving to arabikit.dev

1. Register the domain and add a `CNAME` file containing `arabikit.dev`.
2. Replace every `https://mohamed-haroun.github.io/arabikit` with
   `https://arabikit.dev` in the HTML, sitemap.xml and robots.txt, so canonicals,
   hreflang and the sitemap point at the new host.
