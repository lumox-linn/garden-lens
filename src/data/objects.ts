export type GardenObject = {
  id: string; commonName: string; scientificName: string; family: string;
  type: string; location: string; facts: string;
  links: { name: string; url: string }[];
};

export const OBJECTS: GardenObject[] = [
  {
    id: 'vanda_miss_joaquim', commonName: 'Vanda Miss Joaquim', scientificName: 'Papilionanthe Miss Joaquim',
    family: 'Orchidaceae', type: 'Flower', location: 'National Orchid Garden',
    facts: "Singapore's national flower since 1981. It is a hybrid of two Papilionanthe orchids, first bred by Agnes Joaquim in 1893, and it flowers all year round.",
    links: [
      { name: 'NParks Flora & Fauna Web', url: 'https://www.nparks.gov.sg/florafaunaweb' },
      { name: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Vanda_Miss_Joaquim' },
    ],
  },
  {
    id: 'bamboo_orchid', commonName: 'Bamboo orchid', scientificName: 'Arundina graminifolia',
    family: 'Orchidaceae', type: 'Flower', location: '[add location from NParks]',
    facts: '[Add 1–2 short facts from NParks]',
    links: [{ name: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Arundina' }],
  },
  {
    id: 'philippine_ground_orchid', commonName: 'Philippine ground orchid', scientificName: 'Spathoglottis plicata',
    family: 'Orchidaceae', type: 'Flower', location: '[add location from NParks]',
    facts: '[Add 1–2 short facts from NParks]',
    links: [{ name: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Spathoglottis_plicata' }],
  },
];

export const getObject = (id: string) => OBJECTS.find(o => o.id === id);