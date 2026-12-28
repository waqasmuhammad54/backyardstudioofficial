/** Extra depth for one translated article. Prices must match /pricing. */
export type PostExtra = {
  /** Two sections: heading, text. */
  s: [string, string][];
  /** Questions people search, with direct answers. */
  q: [string, string][];
  /** Service slugs in the same language. */
  svc: string[];
  /** Related article slugs in the same language. */
  more: string[];
};
