# Modura Design Group: server-rendered website content

## Root cause
The existing public page wrappers fetched SEO metadata, but their interactive views fetched the page body in browser-only useEffect calls. In addition, the shared ModuraPageLoader returned an empty screen until sessionStorage had been checked. Even server-rendered children were omitted from the initial HTML.

## Changes
- Server pages now await the existing public API before passing data into their interactive views. Service detail, software expertise detail, and blog detail use the same fetched record as their metadata and JSON-LD.
- Home, services listing, company, career, initial blog listing, portfolio tabs and website navigation/footer are server-fed.
- The loader remains a first-visit browser overlay; the content is always in the DOM.
- Existing POST payloads and API base configuration retain their original contract. The data helper requests 60-second revalidation (as already used by the SEO pages).
- CMS HTML is sanitized on the server with sanitize-html; potentially unsafe tags/attributes, inline style and arbitrary embed content are not emitted. Normal headings, paragraphs, lists, tables, links and images remain supported.
- Missing detail records use Next.js notFound(); failed upstream requests are treated as errors rather than fake content.
- Existing form submissions, CAPTCHA, gallery controls, animations and other interactive behavior remain client-side. Blog pagination after page one remains client-side.
- Nested html/body tags in the website and admin layouts were corrected. Breadcrumbs use h2 on pages that already have a content h1.

## Run and deploy
The included .env retains only your original public API endpoint. Set NEXT_PUBLIC_SITE_URL to your real public website origin in your deployment environment if it is not already configured.

    npm ci
    npm run build
    npm start

The server must be able to reach NEXT_PUBLIC_API_URL during build and at runtime. Deploy the source and lockfile together. Do not use a static-only hosting export for this architecture.

## Verify without JavaScript
Use a known valid slug from the API and run:

    curl -sS http://localhost:3000/servicedetail/YOUR-SERVICE-SLUG > service.html

Open service.html in a text editor or run the verification below. The actual H1 and rich-text description should appear as HTML tags, not just in a serialized React script payload.

    python3 - <<'PY'
    from html.parser import HTMLParser
    class Check(HTMLParser):
        def __init__(self):
            super().__init__()
            self.h1 = False
        def handle_starttag(self, tag, attrs):
            if tag == 'h1': self.h1 = True
        def handle_endtag(self, tag):
            if tag == 'h1': self.h1 = False
        def handle_data(self, data):
            if self.h1: print(data)
    Check().feed(open('service.html').read())
    PY

After deploying, inspect the live URL via View Page Source and Google Search Console URL Inspection. A code change does not guarantee indexing or ranking.
