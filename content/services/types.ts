/** Copy for one translated service page. Prices must match /pricing and lib/prices.ts. */
export type ServiceCopy = {
  /** H1 and breadcrumb name. */
  t: string;
  /** Title tag, without the brand suffix. */
  mt: string;
  md: string;
  /** Direct answer to the page's main question, shown first. */
  a: string;
  hh: string;
  how: string[];
  ph: string;
  price: string;
  inc: string[];
  prep: string[];
  where: string;
  faq: [string, string][];
};
