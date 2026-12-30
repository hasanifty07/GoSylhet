// Photos come from Wikimedia Commons (free to use with credit). `credit` links to the author and licence.
const photo = (file) => ({
  image: `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(file)}?width=1280`,
  credit: `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file)}`,
})

export const PLACES = [
  { name: 'Ratargul Swamp Forest', area: 'Gowainghat, about 26 km from the city', text: 'A freshwater swamp forest you explore by boat. It is at its best in the rainy season, when the trees stand in water.', ...photo('Ratargul_0315.jpg') },
  { name: 'Jaflong', area: 'Gowainghat, about 60 km from the city', text: 'Hills on the Meghalaya border, a stony river, tea gardens and Khasi villages.', ...photo('Jaflong,sylhet.jpg') },
  { name: 'Lalakhal', area: 'Jaintiapur, near the Tamabil road', text: 'A wide stretch of the Sari river known for blue-green water and quiet boat rides.', ...photo('Lalakhal,_Sharighat,_Sylhet,_Bangladesh.jpg') },
  { name: 'Bisnakandi', area: 'Gowainghat', text: 'Clear water flows over stones below the hills. Visitors usually arrive by boat.', ...photo('Bisnakandi.jpg') },
  { name: 'Shah Jalal Dargah', area: 'Sylhet city', text: 'Shrine of the 14th century Sufi saint Shah Jalal. Dress modestly and be respectful.', ...photo('Shah_Jalal_Dargah.jpg') },
  { name: 'Keane Bridge', area: 'Surma river, Sylhet city', text: 'A well-known city landmark, close to Ali Amjad’s Clock.', ...photo('Keane_Bridge,_Sylhet,_BANGLADESH.jpg') },
  { name: 'Tea gardens', area: 'Around Sylhet', text: 'Green rows of tea on low hills, pleasant for a morning walk or drive.', ...photo('Sylhet_Tea_Garden-_2.jpg') },
]
