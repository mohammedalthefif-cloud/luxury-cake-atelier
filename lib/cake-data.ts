export interface Ingredient {
  name: string
  origin: string
}

export interface Cake {
  id: string
  name: string
  collection: string
  shortDescription: string
  description: string
  price: string
  serves: string
  preparationTime: string
  ingredients: Ingredient[]
}

export const cakes: Cake[] = [
  {
    id: 'noir-velours',
    name: 'Noir Velours',
    collection: 'Midnight Collection',
    shortDescription: 'A symphony of dark chocolate and gold leaf, crafted for those who appreciate the finer darkness.',
    description: 'The Noir Velours represents the pinnacle of our chocolate artistry. Three layers of Belgian dark chocolate mousse embrace a heart of Madagascar vanilla ganache, all enrobed in a mirror glaze that captures light like polished obsidian. Each piece is finished with hand-applied 24-karat gold leaf and edible pearls.',
    price: '$450',
    serves: '12-16 guests',
    preparationTime: '72 hours',
    ingredients: [
      { name: 'Single-Origin Dark Chocolate 72%', origin: 'Valrhona, France' },
      { name: 'Madagascar Bourbon Vanilla Beans', origin: 'Sava Region, Madagascar' },
      { name: 'Fresh Normandy Butter', origin: 'Isigny-sur-Mer, France' },
      { name: '24-Karat Edible Gold Leaf', origin: 'Kanazawa, Japan' },
      { name: 'Organic Farm Eggs', origin: 'Local Heritage Farms' },
    ],
  },
  {
    id: 'rose-eternelle',
    name: 'Rose Éternelle',
    collection: 'Botanical Series',
    shortDescription: 'Persian rose water meets French patisserie in this ethereal creation of pink and gold.',
    description: 'Inspired by the rose gardens of Isfahan, this masterpiece features layers of rose-infused sponge, raspberry compote, and Persian rose water cream. The exterior is adorned with hand-sculpted sugar roses and delicate gold filigree. A true ode to romance and refined taste.',
    price: '$380',
    serves: '10-14 guests',
    preparationTime: '48 hours',
    ingredients: [
      { name: 'Persian Damask Rose Water', origin: 'Kashan, Iran' },
      { name: 'Heritage Raspberries', origin: 'Driscoll Estates, California' },
      { name: 'French Almond Flour', origin: 'Provence, France' },
      { name: 'Pink Himalayan Salt', origin: 'Punjab, Pakistan' },
      { name: 'Italian Mascarpone', origin: 'Lombardy, Italy' },
    ],
  },
  {
    id: 'imperial-citrus',
    name: 'Imperial Citrus',
    collection: 'Signature Collection',
    shortDescription: 'Sun-kissed bergamot and Meyer lemon dance beneath a veil of Italian meringue.',
    description: 'A celebration of citrus perfection, the Imperial Citrus layers hand-zested Meyer lemon curd with bergamot-infused Genovese sponge. Crowned with torch-kissed Italian meringue peaks and crystallized citrus, this creation offers a journey from bright acidity to pillowy sweetness.',
    price: '$320',
    serves: '8-12 guests',
    preparationTime: '36 hours',
    ingredients: [
      { name: 'Meyer Lemons', origin: 'Amalfi Coast, Italy' },
      { name: 'Calabrian Bergamot', origin: 'Calabria, Italy' },
      { name: 'Sicilian Pistachios', origin: 'Bronte, Sicily' },
      { name: 'Acacia Honey', origin: 'Piedmont, Italy' },
      { name: 'Free-Range Eggs', origin: 'Local Heritage Farms' },
    ],
  },
  {
    id: 'velvet-truffle',
    name: 'Velvet Truffle',
    collection: 'Grand Reserve',
    shortDescription: 'Périgord truffles infuse this decadent creation with earthy luxury.',
    description: 'Our most exclusive creation features shaved Périgord black truffles folded into a silken chocolate truffle cream. The base of aged Cognac-soaked sponge provides warmth, while a dark chocolate shell protects the precious interior. A true masterpiece for the most discerning palate.',
    price: '$680',
    serves: '8-10 guests',
    preparationTime: '96 hours',
    ingredients: [
      { name: 'Fresh Black Périgord Truffles', origin: 'Dordogne, France' },
      { name: 'Rémy Martin XO Cognac', origin: 'Cognac, France' },
      { name: 'Venezuelan Cacao 70%', origin: 'Barlovento, Venezuela' },
      { name: 'Tahitian Vanilla Beans', origin: 'Taha\'a, French Polynesia' },
      { name: 'Raw Wildflower Honey', origin: 'Provence, France' },
    ],
  },
  {
    id: 'celestial-white',
    name: 'Celestial White',
    collection: 'Bridal Collection',
    shortDescription: 'Pure elegance in white, a monument to celebration and new beginnings.',
    description: 'Designed for life\'s most precious moments, the Celestial White rises in five tiers of French vanilla bean sponge, white chocolate ganache, and champagne-infused buttercream. Each tier is wrapped in hand-rolled fondant and decorated with hundreds of sugar pearls and fresh white orchids.',
    price: '$1,200',
    serves: '80-100 guests',
    preparationTime: '5 days',
    ingredients: [
      { name: 'Tahitian Vanilla Beans', origin: 'Taha\'a, French Polynesia' },
      { name: 'Dom Pérignon Champagne', origin: 'Épernay, France' },
      { name: 'Valrhona Ivoire White Chocolate', origin: 'Tain-l\'Hermitage, France' },
      { name: 'European-Style Butter', origin: 'Échiré, France' },
      { name: 'Fresh White Orchids', origin: 'Curated by Master Florists' },
    ],
  },
]
