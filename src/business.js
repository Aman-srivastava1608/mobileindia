const streetAddress = 'Panitanki Chowk, Near Briyani Kabab, Club Road, Mithanpura'

export const business = {
  name: 'Sri Mobile India',
  url: 'https://mobileindia.netlify.app/',
  phone: '+919934071550',
  displayPhone: '+91 9934071550',
  displayAddress: `${streetAddress}, Muzaffarpur, Bihar 842002, India`,
  address: {
    '@type': 'PostalAddress',
    streetAddress,
    addressLocality: 'Muzaffarpur',
    addressRegion: 'Bihar',
    postalCode: '842002',
    addressCountry: 'IN',
  },
  latitude: 26.1490397,
  longitude: 85.3910825,
  maps: 'https://maps.app.goo.gl/1QDkbhTEDqLS3QU67',
}
