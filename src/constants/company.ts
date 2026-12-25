/** Contact and registration details of the company: the single source for the whole site. */
export const company = {
  name: "Soft-Data",
  legalName: "SOFT-DATA Marek Szczepkowski",
  /** As dialled (`tel:` links, structured data). */
  phone: "+48535154251",
  /** As shown to people. */
  phoneLabel: "+48 535 154 251",
  email: "kontakt@soft-data.pl",
  street: "ul. Marii Dąbrowskiej 13/52",
  postalCode: "10-685",
  city: "Olsztyn",
  country: "PL",
  nip: "739-387-00-60",
  regon: "281628752",
  /** Latitude and longitude of the office. */
  position: [53.7487, 20.51345],
  logoPath: "/logos/social_logo.png",
} as const;
