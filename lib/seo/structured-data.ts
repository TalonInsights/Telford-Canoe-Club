/**
 * Structured data (schema.org JSON-LD) describing the club to search engines.
 *
 * Everything here is asserted to Google as fact, so this file states only what
 * the site itself states elsewhere — the address and committee address from the
 * footer, the Paddle UK affiliation, the three disciplines. Deliberately absent:
 *
 *  - `geo` — nothing in the project records the site's coordinates, and a
 *    guessed latitude would put the club in the wrong place on a map.
 *  - `telephone` — the club publishes an email, not a number.
 *  - `foundingDate` — "since the 1960s" is not a date.
 *  - `sameAs` — no social profiles are published yet. Add them here the moment
 *    they are, because that is what links the club to its own pages elsewhere.
 *  - `openingHours` — sessions run when the river allows, not to a timetable.
 *
 * Client-safe: plain data, no server imports.
 */

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://telfordcanoeclub.co.uk'

export const CLUB_NAME = 'Telford Canoe Club'

/** One sentence, reused by the page description and the structured data. */
export const CLUB_DESCRIPTION =
  "A members' paddlesports club on its own gated stretch of the Severn at Jackfield Rapids, Ironbridge: whitewater kayaking, freestyle and paddleboarding."

/** The same address the footer and the venue page give. */
const ADDRESS = {
  '@type': 'PostalAddress',
  streetAddress: 'Jackfield Rapids, The Lloyds, Jackfield',
  addressLocality: 'Ironbridge',
  addressRegion: 'Telford',
  postalCode: 'TF8 7HJ',
  addressCountry: 'GB',
} as const

/**
 * The club and the site as one graph, so the two reference each other rather
 * than arriving as unrelated blobs.
 */
export function clubStructuredData(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SportsClub',
        '@id': `${siteUrl}/#club`,
        name: CLUB_NAME,
        description: CLUB_DESCRIPTION,
        url: siteUrl,
        logo: `${siteUrl}/icon.svg`,
        image: `${siteUrl}/opengraph-image`,
        email: 'committee@telfordcanoeclub.co.uk',
        address: ADDRESS,
        sport: ['Whitewater kayaking', 'Freestyle kayaking', 'Paddleboarding'],
        memberOf: {
          '@type': 'Organization',
          name: 'Paddle UK',
        },
      },
      {
        '@type': 'WebSite',
        '@id': `${siteUrl}/#website`,
        url: siteUrl,
        name: CLUB_NAME,
        description: CLUB_DESCRIPTION,
        inLanguage: 'en-GB',
        publisher: { '@id': `${siteUrl}/#club` },
      },
    ],
  }
}
