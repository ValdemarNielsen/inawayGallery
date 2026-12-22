// Edit this file to update the collection. Paths are relative to index.html.
// Optional pixels are the photo dimensions used while loading. Omit for new photos.
// Put new photos in images/. The older photos stay in src/assets/pictures/.
// Use "abstract" or "figure" for category. Enter size as width × height in cm, e.g. size: "80 × 60".
// Find a painting by title and edit its status on the next line.
// "sold" shows Solgt / Sold, "available" shows Til salg / Available, "" leaves it unmarked.
// The titles below are descriptive working titles, based on the photos.
const gallery = {
  // Only the public data-website-id from Umami Cloud. Leave empty to turn analytics off.
  umamiWebsiteId: "15454f57-d253-4991-8e2a-6101070ee8fd",
  instagram: "inaway_gallery",
  featured: "geometry",
  // Kundebilleder / Customer photos appears once you add the first room photo.
  // Upload it to images/, change the filename below and remove the two slashes.
  customerPhotos: [
    // { image: "images/night-room.jpg", painting: "night", da: "Natteblå i stuen", en: "Midnight blue in a living room" },
  ],
  // Add extra photographs to photos, for example ["images/side.jpg", "images/back.jpg"].
  // detail is an optional focal point for a closer look at the main photo.
  paintings: [
    {
      da: "Guld og turkis", en: "Gold and turquoise",
      status: "",
      id: "gold", image: "src/assets/pictures/goldenlinesinsand.jpg", pixels: [963, 1334], category: "abstract",
      size: "", photos: [], detail: "45% 36%",
      altDa: "Felter af guld, turkis og mørkebrun med røde striber.",
      altEn: "Fields of gold, turquoise and deep brown with red stripes."
    },
    {
      da: "Det røde tørklæde", en: "The red headscarf",
      status: "",
      id: "headscarf", image: "src/assets/pictures/africanwoman.jpg", pixels: [1021, 1421], category: "figure",
      size: "", photos: [], detail: "50% 40%",
      altDa: "En kvinde med rødt tørklæde mod en baggrund af gule og blå former.",
      altEn: "A woman in a red headscarf against yellow and blue shapes."
    },
    {
      da: "Farverytmer", en: "Rhythms of colour",
      status: "",
      id: "rhythm", image: "src/assets/pictures/abstractredone.jpg", pixels: [985, 653], category: "abstract",
      size: "", photos: [], detail: "42% 52%",
      altDa: "Et lysende orange bånd gennem lag af pink, blå og grøn.",
      altEn: "A bright orange band crossing layers of pink, blue and green."
    },
    {
      da: "Bølger i sandet", en: "Waves in the sand",
      status: "",
      id: "waves", image: "src/assets/pictures/curvesinsand.jpg", pixels: [903, 1237], category: "abstract",
      size: "", photos: [], detail: "29% 78%",
      altDa: "En bølget turkis linje hen over mørke og lyse flader.",
      altEn: "A turquoise wave across contrasting dark and light areas."
    },
    {
      da: "Side om side", en: "Side by side",
      status: "",
      id: "together", image: "src/assets/pictures/valentine.jpg", pixels: [955, 731], category: "figure",
      size: "", photos: [], detail: "50% 48%",
      altDa: "To turkise skikkelser står tæt sammen på en rød baggrund med guldfelter.",
      altEn: "Two turquoise figures standing close together against red and gold."
    },
    {
      da: "Natteblå", en: "Midnight blue",
      status: "sold",
      id: "night", image: "src/assets/pictures/valdesbillede.jpg", pixels: [1063, 1377], category: "abstract",
      size: "", photos: [], detail: "53% 55%",
      altDa: "Mørkeblå cirkelstrøg og små firkanter i guld.",
      altEn: "Midnight blue circular strokes and small golden squares."
    },
    {
      da: "Geometri", en: "Geometry",
      status: "",
      id: "geometry", image: "src/assets/pictures/geometry.jpg", pixels: [1079, 769], category: "abstract",
      size: "", photos: [], detail: "44% 51%",
      altDa: "Sorte buer og lyse firkanter på tværs af lag af blå, rosa og okker.",
      altEn: "Black arcs and pale squares across layers of blue, pink and ochre."
    },
    {
      da: "Hånd i hånd", en: "Hand in hand",
      status: "",
      id: "couple", image: "src/assets/pictures/coupleholdinghands.jpg", pixels: [931, 1386], category: "figure",
      size: "", photos: [], detail: "48% 28%",
      altDa: "To farverige figurer med en lille hund på en mørkeblå baggrund.",
      altEn: "Two colourful figures with a little dog against deep blue."
    },
    {
      da: "Røde lag", en: "Layers of red",
      status: "sold",
      id: "red", image: "src/assets/pictures/redpainting.jpg", pixels: [2831, 1925], category: "abstract",
      size: "", photos: [], detail: "54% 46%",
      altDa: "Overlappende felter i vinrødt, rosa og guld med tynde lyse streger.",
      altEn: "Overlapping burgundy, pink and gold shapes with delicate pale lines."
    },
    {
      da: "To venner", en: "Two friends",
      status: "",
      id: "friends", image: "src/assets/pictures/twofriends.jpg", pixels: [968, 1305], category: "figure",
      size: "", photos: [], detail: "36% 31%",
      altDa: "To flerfarvede ansigter vender sig mod hinanden på en pink baggrund.",
      altEn: "Two multicoloured faces turned towards each other against pink."
    },
    {
      da: "Røde cirkler", en: "Red circles",
      status: "",
      id: "circles", image: "src/assets/pictures/bloodcircles.jpg", pixels: [1019, 1015], category: "abstract",
      size: "", photos: [], detail: "63% 62%",
      altDa: "To cirkler af brede røde penselstrøg på en grå flade.",
      altEn: "Two circles of broad red brushstrokes on grey."
    },
    {
      da: "Dansen", en: "The dance",
      status: "",
      id: "dance", image: "src/assets/pictures/peopledancing.jpg", pixels: [783, 528], category: "figure",
      size: "", photos: [], detail: "45% 50%",
      altDa: "Tre dansende figurer omgivet af noder på en rød baggrund.",
      altEn: "Three dancing figures surrounded by musical notes against red."
    },
    {
      da: "Uendelighed", en: "Infinity",
      status: "",
      id: "infinity", image: "src/assets/pictures/infinity.jpg", pixels: [1028, 674], category: "abstract",
      size: "", photos: [], detail: "35% 54%",
      altDa: "Et sort uendelighedstegn malet med brede strøg på rødt.",
      altEn: "A black infinity symbol painted in sweeping strokes on red."
    },
    {
      da: "Ansigter i rødt", en: "Faces in red",
      status: "",
      id: "faces", image: "src/assets/pictures/redsquarefaces.jpg", pixels: [986, 1363], category: "figure",
      size: "", photos: [], detail: "49% 44%",
      altDa: "Ansigter tegnet med sorte linjer i ni røde felter.",
      altEn: "Faces outlined in black in nine red squares."
    }
  ]
};
