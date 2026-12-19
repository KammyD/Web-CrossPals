# CrossPals English procurement pages

The English site serves overseas buyers evaluating factories, samples and finished orders. The homepage summarizes capabilities. Services and Industries are independent guides with a buying decision, a worked example and a route into the quote form. Keep the existing Astro static routes and preserve the separate locale pages. This is a local design revision awaiting review.

## Layout and content

- The home and industry galleries share the three-column product grid in `src/components/buying/Sectors.astro`. The Services page groups tasks by stage and links to the document each buyer can expect.
- Use `src/styles/procurement.css` for the existing English brand and `src/styles/buying.css` for guide tokens, section navigation, tables and mobile layouts. Keep text outside the product image on detail pages. The Services panorama uses a left-side contrast gradient.
- Keep names, slugs, scope and short descriptions in `src/data/procurement.ts`. Match each slug to one entry in `src/data/industry-guides.ts` or `src/data/service-guides.ts`. Set category-specific photography in the industry template and verify related links.
- The tables, resource directory and static CSV downloads use the same guide records. Keep example language explicit and exclude real customer information. The contact form opens an email draft. The comparison tool runs locally and does not quote CrossPals fees.
- Local WebP illustrations in `public/img/procurement/` include generated images. They illustrate categories and processes and do not establish factory ownership, employee identity or actual orders.

## Review

Build with `npm run build` and preview with `npm run preview -- --port 9436 --host 127.0.0.1`. Check the service stage links, example report, industry filter, mobile table labels, cost comparison, CSV downloads and inquiry prefill. When replacing illustrations, retain the subject framing and verify it at both desktop and phone widths. Keep the buyer guides and linked examples in sync before publication.
