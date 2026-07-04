export const site = {
  name: 'Infinity22 Property Accountants',
  shortName: 'Infinity22',
  url: 'https://infinity22propertyaccountants.deepmindworks.com',
  phone: '1300 123 456',
  email: 'hello@infinity22.com.au',
  address: {
    street: 'Brisbane City',
    locality: 'Brisbane',
    region: 'QLD',
    postcode: '4000',
    country: 'AU'
  },
  geo: {
    latitude: -27.4698,
    longitude: 153.0251
  }
};

export const brisbane = {
  slug: 'brisbane',
  name: 'Brisbane',
  state: 'QLD',
  mapQuery: 'Brisbane QLD Australia',
  headline: 'Property accountants in Brisbane',
  localAngle:
    'Brisbane property investors are often balancing rising land values, interstate demand, new-build activity, rental yield pressure and Queensland tax rules.',
  suburbs: ['Brisbane CBD', 'New Farm', 'West End', 'South Brisbane', 'Paddington', 'Teneriffe', 'Toowong', 'Hamilton']
};

export const services = [
  {
    slug: 'property-accountants-brisbane',
    name: 'Property Accountants Brisbane',
    shortName: 'Property Accounting',
    keyword: 'property accountants Brisbane',
    title: 'Property Accountants Brisbane | Infinity22',
    meta:
      'Specialist property accountants in Brisbane for investors, landlords and developers. Get tax, bookkeeping and portfolio accounting built around property.',
    intro:
      'Specialist Brisbane property accountants for rental income, structures, deductions, development costs and investor cash flow.',
    proof:
      'We organise your property records, review tax positions, identify missed deductions and create reporting that supports better portfolio decisions.',
    outcomes: ['Cleaner property records', 'ATO-ready rental schedules', 'Portfolio-level reporting', 'Structure-aware tax support'],
    audience: 'investors, landlords and property-led businesses'
  },
  {
    slug: 'tax-accountants-property-investors',
    name: 'Tax Accountants for Property Investors',
    shortName: 'Investor Tax',
    keyword: 'tax accountants for property investors Brisbane',
    title: 'Tax Accountants for Property Investors Brisbane | Infinity22',
    meta:
      'Brisbane tax accountants for property investors. Plan deductions, rental income, CGT, GST where relevant and investor tax outcomes.',
    intro:
      'Property investor tax is not generic tax work. We help Brisbane investors plan before year end, before a sale and before the next acquisition.',
    proof:
      'Our tax support covers rental schedules, depreciation coordination, interest, GST considerations, entity reviews and property transaction planning.',
    outcomes: ['Year-round tax visibility', 'Deduction reviews', 'Pre-sale tax estimates', 'Entity and structure guidance'],
    audience: 'Brisbane property investors'
  },
  {
    slug: 'bookkeeping-property-investors',
    name: 'Bookkeeping for Property Investors',
    shortName: 'Investor Bookkeeping',
    keyword: 'bookkeeping for property investors Brisbane',
    title: 'Bookkeeping for Property Investors Brisbane | Infinity22',
    meta:
      'Bookkeeping for Brisbane property investors, landlords and property businesses. Keep rental income, expenses, BAS and cash flow properly tracked.',
    intro:
      'Keep every property, loan, tenant payment and expense category easy to reconcile so tax time does not become a reconstruction exercise.',
    proof:
      'We set up Xero, MYOB or QuickBooks files around property ownership, GST treatment, loan accounts, agent statements and recurring investment costs.',
    outcomes: ['Monthly reconciliations', 'Agent statement processing', 'BAS-ready GST coding', 'Cash-flow reporting'],
    audience: 'landlords and property portfolio owners'
  },
  {
    slug: 'rental-property-tax',
    name: 'Rental Property Tax Accounting',
    shortName: 'Rental Tax',
    keyword: 'rental property tax accountant Brisbane',
    title: 'Rental Property Tax Accountant Brisbane | Infinity22',
    meta:
      'Rental property tax accountant in Brisbane for landlords and investors. Track income, deductions, depreciation and compliance clearly.',
    intro:
      'Rental properties carry a surprising amount of tax detail, from agent fees and repairs to interest, depreciation and private-use adjustments.',
    proof:
      'We prepare clean rental property schedules and help you capture supportable deductions without blurring repairs, improvements and capital costs.',
    outcomes: ['Accurate rental schedules', 'Deduction capture', 'Depreciation coordination', 'Clear repair vs capital treatment'],
    audience: 'Brisbane landlords'
  },
  {
    slug: 'property-tax-advisory',
    name: 'Property Tax Advisory',
    shortName: 'Property Tax Advisory',
    keyword: 'property tax advisory Brisbane',
    title: 'Property Tax Advisory Brisbane | Infinity22 Property Accountants',
    meta:
      'Strategic property tax advisory for Brisbane investors, developers, landlords and SMSF property owners. Get advice on structures, CGT, GST, margin scheme, rulings, land tax, stamp duty and restructures.',
    intro:
      'Strategic property tax advisory for investors, developers, landlords and SMSF property owners making acquisition, holding, development, sale or restructure decisions.',
    proof:
      'We help review structures, income tax, CGT, GST and margin scheme considerations, written advice positions, advance findings and private binding ruling support.',
    outcomes: ['Tax clarity before decisions', 'GST and transaction review', 'Written advice support', 'Ruling and findings support'],
    audience: 'property investors, developers, landlords, SMSF property owners and clients planning transactions'
  },
  {
    slug: 'property-development-accounting',
    name: 'Property Development Accounting',
    shortName: 'Development Accounting',
    keyword: 'property development accountant Brisbane',
    title: 'Property Development Accountant Brisbane | Infinity22',
    meta:
      'Property development accountants in Brisbane for developers managing project costs, GST, margin scheme considerations and tax.',
    intro:
      'Development accounting needs clean project numbers, GST awareness and margin visibility before decisions become expensive.',
    proof:
      'We help track acquisition costs, build costs, funding, GST, margin scheme considerations, entity records and project performance.',
    outcomes: ['Project cost tracking', 'GST and margin support', 'Margin reporting', 'Developer tax planning'],
    audience: 'developers and construction-focused investors'
  },
  {
    slug: 'smsf-property-accounting',
    name: 'SMSF Property Accounting',
    shortName: 'SMSF Property',
    keyword: 'SMSF property accountant Brisbane',
    title: 'SMSF Property Accountant Brisbane | Infinity22',
    meta:
      'SMSF property accounting in Brisbane for investors holding residential or commercial property inside superannuation.',
    intro:
      'Property inside an SMSF brings extra compliance pressure. We help keep fund records tidy, rental income reconciled and audit support ready.',
    proof:
      'Our SMSF property accounting covers rental income, expenses, loan records, member balances, audit workpapers and compliance-focused reporting.',
    outcomes: ['Audit-ready SMSF records', 'Rental income reconciliation', 'LRBA record support', 'Compliance-focused reporting'],
    audience: 'SMSF trustees investing in property'
  }
];

export const processSteps = [
  ['01', 'Discovery call', 'We map your Brisbane property portfolio, goals, entities and immediate tax questions.'],
  ['02', 'Property review', 'We review ownership, loans, rental records, prior returns and bookkeeping setup.'],
  ['03', 'Tax and reporting plan', 'You get practical next steps for deductions, compliance, reporting and structure.'],
  ['04', 'Ongoing support', 'We keep the records clean and advise before tax decisions become urgent.']
];

export function getService(slug: string) {
  return services.find((service) => service.slug === slug);
}

export function url(path = '') {
  return `${site.url}${path}`;
}
