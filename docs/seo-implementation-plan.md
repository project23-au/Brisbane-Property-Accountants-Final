# Infinity22 Property Accountants Brisbane SEO Rebuild

## Reference Direction

The reference mockup at `https://infinity22propertyaccountants.deepmindworks.com/` is a single-page Brisbane property-accounting concept. Its working content direction is:

- Specialist property accountants for investors and developers.
- Investor tax strategy, rental property tax, SMSF property, CGT and portfolio structuring.
- Tools: Xero, MYOB, QuickBooks and property management platforms.
- Conversion path: book a strategy call or request consultation.

The mockup navigation links were returning 404 pages, so the production rebuild creates those missing pages with a modern Astro structure.

## Full Sitemap Structure

- `/`
- `/services/`
- `/services/property-accountants-brisbane/`
- `/services/tax-accountants-property-investors/`
- `/services/bookkeeping-property-investors/`
- `/services/rental-property-tax/`
- `/services/capital-gains-tax-property/`
- `/services/property-development-accounting/`
- `/services/smsf-property-accounting/`
- `/brisbane/`
- `/about/`
- `/contact/`
- `/book-consultation/`

## Page-by-Page SEO Breakdown

| Page | Primary keyword | Title | Purpose |
| --- | --- | --- | --- |
| `/` | property accountants Brisbane | Property Accountants Brisbane \| Infinity22 Property Accountants | Main conversion landing page |
| `/services/` | property accounting services Brisbane | Property Accounting Services Brisbane \| Infinity22 | Service hub |
| `/services/property-accountants-brisbane/` | property accountants Brisbane | Property Accountants Brisbane \| Infinity22 | Primary service page |
| `/services/tax-accountants-property-investors/` | tax accountants for property investors Brisbane | Tax Accountants for Property Investors Brisbane \| Infinity22 | Investor tax page |
| `/services/bookkeeping-property-investors/` | bookkeeping for property investors Brisbane | Bookkeeping for Property Investors Brisbane \| Infinity22 | Bookkeeping page |
| `/services/rental-property-tax/` | rental property tax accountant Brisbane | Rental Property Tax Accountant Brisbane \| Infinity22 | Rental tax page |
| `/services/capital-gains-tax-property/` | property capital gains tax accountant Brisbane | Property Capital Gains Tax Accountant Brisbane \| Infinity22 | CGT page |
| `/services/property-development-accounting/` | property development accountant Brisbane | Property Development Accountant Brisbane \| Infinity22 | Developer page |
| `/services/smsf-property-accounting/` | SMSF property accountant Brisbane | SMSF Property Accountant Brisbane \| Infinity22 | SMSF page |
| `/brisbane/` | Brisbane property accountants | Brisbane Property Accountants \| Local Property Tax & Bookkeeping | Local SEO hub |
| `/book-consultation/` | property accounting strategy call Brisbane | Book a Property Accounting Strategy Call Brisbane \| Infinity22 | Conversion page |

## Schema Examples

LocalBusiness schema:

```json
{
  "@context": "https://schema.org",
  "@type": "AccountingService",
  "@id": "https://infinity22propertyaccountants.deepmindworks.com/#localbusiness",
  "name": "Infinity22 Property Accountants",
  "telephone": "1300 123 456",
  "email": "hello@infinity22.com.au",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Brisbane City",
    "addressLocality": "Brisbane",
    "addressRegion": "QLD",
    "postalCode": "4000",
    "addressCountry": "AU"
  },
  "areaServed": {
    "@type": "City",
    "name": "Brisbane, QLD"
  }
}
```

Service schema:

```json
{
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": "https://infinity22propertyaccountants.deepmindworks.com/services/tax-accountants-property-investors/#service",
  "name": "Tax Accountants for Property Investors",
  "alternateName": "tax accountants for property investors Brisbane",
  "areaServed": "Brisbane, QLD, Australia",
  "serviceType": "Tax Accountants for Property Investors"
}
```

FAQ schema is included on the home page for high-intent Brisbane property-accounting questions.

## Internal Linking Plan

- Home links to `/services/`, `/brisbane/`, `/book-consultation/` and every service page.
- Services hub links to each service landing page.
- Each service page links back to `/services/`, `/brisbane/` and `/book-consultation/`.
- Brisbane local hub links to every property service page.
- Header and footer reinforce priority conversion and money pages.

Recommended anchor strategy:

- `property accountants Brisbane`
- `tax accountants for property investors Brisbane`
- `bookkeeping for property investors Brisbane`
- `rental property tax accountant Brisbane`
- `property capital gains tax accountant Brisbane`
- `SMSF property accountant Brisbane`

## Image Naming Structure

Generated WebP target names:

- `property-accountants-brisbane-hero.webp`
- `tax-accountants-property-investors-brisbane.webp`
- `bookkeeping-property-investors-brisbane.webp`
- `rental-property-tax-accountant-brisbane.webp`
- `property-development-accountant-brisbane.webp`
- `smsf-property-accountant-brisbane.webp`

Current generated source assets:

- `public/images/property-accountants-brisbane-hero.png`
- `src/assets/images/property-accountants-brisbane-hero.png`

Alt text example:

- `Brisbane property accountants reviewing investor tax and rental property reports`

## Dependency Research

Astro project dependencies configured:

- `astro`: static site framework for high-speed pages.
- `@astrojs/sitemap`: sitemap generation from Astro routes.

Recommended install command once a package manager is available:

```bash
npm install
npm run build
```

Astro official references:

- `https://docs.astro.build/en/install-and-setup/`
- `https://docs.astro.build/en/guides/integrations-guide/sitemap/`
- `https://docs.astro.build/en/guides/images/`

## Final Implementation Checklist

- [x] Existing mockup content direction reviewed.
- [x] Previous Australia-wide architecture replaced with Brisbane-first SEO structure.
- [x] Astro config, sitemap integration and robots file added.
- [x] Brisbane property-accounting landing page implemented.
- [x] Service hub implemented.
- [x] Individual service landing pages implemented.
- [x] Brisbane local SEO hub implemented.
- [x] About, contact and consultation pages implemented.
- [x] LocalBusiness, Service, FAQ and Breadcrumb JSON-LD helpers implemented.
- [x] Google Map embedded on Brisbane local pages.
- [x] Generated hero image saved with descriptive project filename.
- [x] Dependencies installed and `npm` available in PATH.
- [ ] Convert source PNG images to WebP when an image encoder or Astro build pipeline is available.
- [x] Production build verified with `npm run build`.
- [ ] Run Lighthouse/Core Web Vitals verification.
