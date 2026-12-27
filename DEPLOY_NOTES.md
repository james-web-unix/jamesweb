# James Web — Website Revision 2026-12-28

## Review branch
This branch implements the 28 December 2026 website revision notice. It is intended for review and deployment testing. Main has not been changed by this revision.

## Organisational hierarchy
- Luminary Technicals is the parent organisation.
- James Web Networking (JWN) is designated as a 100%-owned Private Sub-company of Luminary Technicals; this is an internal ownership classification and does not, by itself, establish separate Private Limited incorporation.
- JWN LTIC: LT-PSC-JWN.
- James Web is a registered project under JWN; LTIC: LT-PSC-JWN-1.
- JSET is a separate research concept under JWN; LTIC: LT-PSC-JWN-2. Proposed capabilities are not represented as operational.
- James Web Logical is published by Luminary Books under Luminary Literacy; it is a publication, not an automatically classified JWN project.

## Register dependency
The connected GitHub account has access to the James Web and JWN repositories but not the source repository for the Luminary Technicals official register. The public register index identifies JWN as a Private Sub-company, while its individual live profile routes currently redirect to older Directive pages and display LT-DSC codes. The public parent profile routes must be corrected before LTIC links can be called verified or the ecosystem considered fully synchronised. Until then, site LTIC anchors point to the official Private Sub-companies directory.

## Reader
- The canonical reader URL is `/reader/?book=logical`.
- Legacy `/reader/?logical` links remain accepted.
- An empty `book=` parameter no longer falls through to a false book ID.
- PDF.js unavailability produces a retry path and a direct PDF link.
- Bookmarks and recently-read data use guarded local storage access.
- The PDF source is `/books-library/logical.pdf`.

## Offline and privacy
- Service-worker cache version was incremented.
- Core Updates and security.txt paths are added to the precache.
- The Logical PDF is precached and runtime-cached after successful requests for offline reuse.
- PDF.js and font/icon CDN resources may still require network access unless the browser has cached them.
- Reader bookmarks, recent-reading state and the Legal Lab checklist are local browser state; hosting logs and external resource requests are disclosed in the Privacy Policy.

## Learning
- James Web Logical remains the only released learning resource.
- The catalogue includes search and no-results messaging, plus difficulty and prerequisites.
- James Web Onion Mode remains Coming Soon.
- No unsupported progress-tracking capability is advertised.

## Still required before release approval
1. Correct the upstream Luminary Technicals profile records so JWN and child projects show LT-PSC codes and the Private Sub-company classification on the actual live destination URLs.
2. Confirm the direct LTIC profile destinations after that correction.
3. Verify Amazon Kindle and Google Play Books availability and regional prices; no fixed worldwide retail price is claimed.
4. Test the deployed reader for direct load, refresh, page/chapter navigation, search, bookmarks, recent reading, mobile layout, zoom and fullscreen.
5. Test PDF offline availability after first successful fetch and service-worker updates.
6. Test contact and security reporting routes.
7. Run browser console/network, accessibility, sitemap, robots and structured-data checks after deployment.

Do not mark the revision complete until the reader, project identity, LTIC integration and all critical release checks have passed.
