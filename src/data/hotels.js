// Static hotel list (no database needed yet).
// Images are random hotel photos, not the actual hotel. `fallback` shows if one cannot load.
// Contact details were collected from public listings in December 2026. Re-check before publishing.
export const HOTELS = [
  {
    id: 'grand-sylhet', name: 'Grand Sylhet Hotel & Resort', type: 'Luxury',
    address: 'Boroshala, Khadimnagar, Airport Road, Sylhet', phone: '+880 1313-204020',
    details: 'Large hotel and resort a few minutes from Osmani International Airport.',
    image: 'https://loremflickr.com/800/450/hotel?lock=7', fallback: '/hotels/luxury.svg',
  },
  {
    id: 'rose-view', name: 'Rose View Hotel', type: 'City hotel',
    address: 'Shahjalal Uposhohor, Sylhet 3100', phone: '+880 821-721835',
    details: 'City hotel with an outdoor pool, health club and meeting rooms.',
    image: 'https://loremflickr.com/800/450/hotel?lock=14', fallback: '/hotels/city.svg',
  },
  {
    id: 'noorjahan-grand', name: 'Hotel Noorjahan Grand', type: 'Business',
    address: 'Waves 1, Ritz Tower, Dargah Gate, Sylhet', phone: '+880 1930-111666',
    details: 'Near the Dargah, with a restaurant, terrace and fitness centre.',
    image: 'https://loremflickr.com/800/450/hotel?lock=21', fallback: '/hotels/business.svg',
  },
  {
    id: 'nazimgarh', name: 'Nazimgarh Garden Resort', type: 'Resort',
    address: 'Khadim Nagar, Sylhet', phone: '+880 1712-027722',
    details: 'Garden resort outside the city centre, for a quieter stay.',
    image: 'https://loremflickr.com/800/450/hotel?lock=28', fallback: '/hotels/resort.svg',
  },
]
