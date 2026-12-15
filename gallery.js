// Edit this file to update the collection. Paths are relative to index.html.
// Optional pixels are the photo dimensions used while loading. Omit for new photos.
// Put new photos in images/. The older photos stay in src/assets/pictures/.
// Use "abstract" or "figure" for category. Enter size as width × height in cm, e.g. size: "80 × 60".
// Set status to "available" or "sold" only when confirmed. Otherwise leave it out.
// The titles below are descriptive working titles, based on the photos.
const gallery = {
  // Only the public data-website-id from Umami Cloud. Leave empty to turn analytics off.
  umamiWebsiteId: "15454f57-d253-4991-8e2a-6101070ee8fd",
  instagram: "inaway_gallery",
  featured: "geometry",
  // Photos received from buyers. Add one image path per line, in quotes.
  // Optional: link a photo to a sold painting by its id (see README).
  customerPhotos: [
    { image: "src/assets/pictures/valdesbillede.jpg", painting: "night", da: "Natteblå", en: "Midnight blue" }
  ],
  // Add extra photographs to photos, for example ["images/side.jpg", "images/back.jpg"].
  // detail is an optional focal point for a closer look at the main photo.
  paintings: [
    {
      id: "gold", image: "src/assets/pictures/goldenlinesinsand.jpg", pixels: [963, 1334], category: "abstract",
      size: "", photos: [], detail: "45% 36%",
      da: "Guld og turkis", en: "Gold and turquoise",
      altDa: "Felter af guld, turkis og mørkebrun med røde striber.",
      altEn: "Fields of gold, turquoise and deep brown with red stripes."
    },
    {
      id: "headscarf", image: "src/assets/pictures/africanwoman.jpg", pixels: [1021, 1421], category: "figure",
      size: "", photos: [], detail: "50% 40%",
      da: "Det røde tørklæde", en: "The red headscarf",
      altDa: "En kvinde med rødt tørklæde mod en baggrund af gule og blå former.",
      altEn: "A woman in a red headscarf against yellow and blue shapes."
    },
    {
      id: "rhythm", image: "src/assets/pictures/abstractredone.jpg", pixels: [985, 653], category: "abstract",
      size: "", photos: [], detail: "42% 52%",
      da: "Farverytmer", en: "Rhythms of colour",
      altDa: "Et lysende orange bånd gennem lag af pink, blå og grøn.",
      altEn: "A bright orange band crossing layers of pink, blue and green."
    },
    {
      id: "waves", image: "src/assets/pictures/curvesinsand.jpg", pixels: [903, 1237], category: "abstract",
      size: "", photos: [], detail: "29% 78%",
      da: "Bølger i sandet", en: "Waves in the sand",
      altDa: "En bølget turkis linje hen over mørke og lyse flader.",
      altEn: "A turquoise wave across contrasting dark and light areas."
    },
    {
      id: "together", image: "src/assets/pictures/valentine.jpg", pixels: [955, 731], category: "figure",
      size: "", photos: [], detail: "50% 48%",
      da: "Side om side", en: "Side by side",
      altDa: "To turkise skikkelser står tæt sammen på en rød baggrund med guldfelter.",
      altEn: "Two turquoise figures standing close together against red and gold."
    },
    {
      id: "night", status: "sold", image: "src/assets/pictures/valdesbillede.jpg", pixels: [1063, 1377], category: "abstract",
      size: "", photos: [], detail: "53% 55%",
      da: "Natteblå", en: "Midnight blue",
      altDa: "Mørkeblå cirkelstrøg og små firkanter i guld.",
      altEn: "Midnight blue circular strokes and small golden squares."
    },
    {
      id: "geometry", image: "src/assets/pictures/geometry.jpg", pixels: [1079, 769], category: "abstract",
      size: "", photos: [], detail: "44% 51%",
      da: "Geometri", en: "Geometry",
      altDa: "Sorte buer og lyse firkanter på tværs af lag af blå, rosa og okker.",
      altEn: "Black arcs and pale squares across layers of blue, pink and ochre."
    },
    {
      id: "couple", image: "src/assets/pictures/coupleholdinghands.jpg", pixels: [931, 1386], category: "figure",
      size: "", photos: [], detail: "48% 28%",
      da: "Hånd i hånd", en: "Hand in hand",
      altDa: "To farverige figurer med en lille hund på en mørkeblå baggrund.",
      altEn: "Two colourful figures with a little dog against deep blue."
    },
    {
      id: "red", image: "src/assets/pictures/redpainting.jpg", pixels: [2831, 1925], category: "abstract",
      size: "", photos: [], detail: "54% 46%",
      da: "Røde lag", en: "Layers of red",
      altDa: "Overlappende felter i vinrødt, rosa og guld med tynde lyse streger.",
      altEn: "Overlapping burgundy, pink and gold shapes with delicate pale lines."
    },
    {
      id: "friends", image: "src/assets/pictures/twofriends.jpg", pixels: [968, 1305], category: "figure",
      size: "", photos: [], detail: "36% 31%",
      da: "To venner", en: "Two friends",
      altDa: "To flerfarvede ansigter vender sig mod hinanden på en pink baggrund.",
      altEn: "Two multicoloured faces turned towards each other against pink."
    },
    {
      id: "circles", image: "src/assets/pictures/bloodcircles.jpg", pixels: [1019, 1015], category: "abstract",
      size: "", photos: [], detail: "63% 62%",
      da: "Røde cirkler", en: "Red circles",
      altDa: "To cirkler af brede røde penselstrøg på en grå flade.",
      altEn: "Two circles of broad red brushstrokes on grey."
    },
    {
      id: "dance", image: "src/assets/pictures/peopledancing.jpg", pixels: [783, 528], category: "figure",
      size: "", photos: [], detail: "45% 50%",
      da: "Dansen", en: "The dance",
      altDa: "Tre dansende figurer omgivet af noder på en rød baggrund.",
      altEn: "Three dancing figures surrounded by musical notes against red."
    },
    {
      id: "infinity", image: "src/assets/pictures/infinity.jpg", pixels: [1028, 674], category: "abstract",
      size: "", photos: [], detail: "35% 54%",
      da: "Uendelighed", en: "Infinity",
      altDa: "Et sort uendelighedstegn malet med brede strøg på rødt.",
      altEn: "A black infinity symbol painted in sweeping strokes on red."
    },
    {
      id: "faces", image: "src/assets/pictures/redsquarefaces.jpg", pixels: [986, 1363], category: "figure",
      size: "", photos: [], detail: "49% 44%",
      da: "Ansigter i rødt", en: "Faces in red",
      altDa: "Ansigter tegnet med sorte linjer i ni røde felter.",
      altEn: "Faces outlined in black in nine red squares."
    }
  ]
};
