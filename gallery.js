// Edit paintings in paintings.json or in Pages CMS. Other site settings live here.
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
  paintings: [] // Filled from paintings.json on startup.
};
