# Inaway_Gallery

[Open in Danish](https://valdemarnielsen.github.io/inawayGallery/?lang=da) · [Open in English](https://valdemarnielsen.github.io/inawayGallery/?lang=en) · [Instagram](https://www.instagram.com/inaway_gallery/)

The gallery uses plain HTML, CSS and JavaScript. Open `index.html` in a browser to preview a downloaded copy. No installation or build is needed. GitHub Pages publishes changes committed to the root of `main`.

## Add a painting

1. Open [images](images) and choose **Add file** then **Upload files**. Upload a JPG or WebP photo. A simple file name such as `morning.jpg` works well. Check the spelling and capital letters.
2. Open [gallery.js](gallery.js), select the pencil and paste the example below immediately after `paintings: [`. Keep the comma after the closing brace. Change the example values.
3. Commit the change. Open the website after GitHub Pages finishes publishing and try both flags.

```js
{
  da: "Morgen", en: "Morning",
  status: "available",
  id: "morning",
  image: "images/morning.jpg",
  category: "abstract",
  altDa: "Lyseblå og gyldne penselstrøg over en mørk horisont.",
  altEn: "Pale blue and golden strokes above a dark horizon.",
  size: "80 × 60"
},
```

Give each painting a unique id. Set category to `abstract` or `figure`. The order of the entries controls the browsing order. The gallery keeps each photograph's proportions. The first 14 photos are in [the original folder](src/assets/pictures). Their titles are working descriptions from the photographs.

Each painting has its own `size` field in [gallery.js](gallery.js). Replace `size: ""` with `size: "80 × 60"` for a painting 80 cm wide and 60 cm tall. You can also type `80 x 60`. The detail view adds cm automatically and labels the order in both languages. Leave the field empty to hide the size row. The optional `pixels` field reserves space while a photo loads. Omit it or update it when replacing a photo. To override the default acrylic label, include a field such as `medium: { da: "Olie", en: "Oil" },`.

## Mark a painting as sold

In [gallery.js](gallery.js), find the title. Edit the `status` line immediately below it. Use `status: ""` to leave it unmarked. Set `status: "available"` to show that a work is for sale. Set `status: "sold"` to add a small **Solgt** or **Sold** label to its preview and hide purchase enquiries. Visitors can still open, zoom and share the painting. Messages, prices and payment are handled privately.

## Add photos of the same painting

Upload the extra files to [images](images). In [gallery.js](gallery.js), find the painting and replace its empty `photos: []` with `photos: ["images/edge.jpg", "images/frame.jpg"]`, using your own filenames. Keep the comma following the list. The original photograph always opens first. Thumbnails follow the order of the list.

For a more descriptive thumbnail, you can replace a filename in the list with an object such as `{ image: "images/edge.jpg", da: "Lærredets kant", en: "Canvas edge" }`.

The optional `detail` field adds a magnified view of the existing photograph. The two percentages set its horizontal and vertical focal point. Remove the field to omit the detail view. If there are no other views, the thumbnail row disappears automatically.

## Customer photographs

For a room photo of Natteblå, upload the photo to [images](images), replace the example filename under `customerPhotos` in [gallery.js](gallery.js) and remove the two slashes at the start of the example line. The original painting and its sold label stay in the gallery.

Upload the photos you have permission to publish to [images](images). Add their paths to `customerPhotos` at the top of [gallery.js](gallery.js). The **Kundebilleder** / **Customer photos** section and navigation link appear automatically with the first photo. Leave the list empty to hide both. The first entry is shown on the homepage. Adding a second photo enables browsing arrows on the homepage and in the enlarged view.

```js
customerPhotos: [
  "images/room1.jpg",
  { image: "images/room2.jpg", painting: "geometry", da: "Geometri over sofaen", en: "Geometry above the sofa" }
],
```

A plain filename adds a standalone photo. The optional `painting` ID also adds that photo to the matching painting’s thumbnails and marks the work sold if the painting has no status field. An explicit status always takes priority, including an empty string. The optional Danish and English descriptions are for screen readers. Photos are displayed without names, captions or purchasing controls.

## View and zoom

Select a painting to see its information. On a phone, scroll through the details and use **Zoom** for a closer view. Close zoom to return to the same painting. On a computer, the square icon also opens the full photo directly. Click or tap the enlarged photo to switch between the full picture and a close view. Move the pointer or drag on a phone to explore the details. Select the percentage to fit the whole photo again.

The viewer in [zoom.js](zoom.js) also handles customer photographs. For the clearest close views, upload the largest sharp photo you have.

## Share a painting

Open the painting on the public site and select **Copy link** or **Kopiér link**. The link opens that painting in the current language, for example [Geometri](https://valdemarnielsen.github.io/inawayGallery/?painting=geometry&lang=da). Keep the painting's `id` unchanged when updating its name or moving it in the gallery so existing links continue to work.

## Visitor statistics

1. Sign up for [Umami Cloud](https://cloud.umami.is/signup). Choose the free Hobby plan and EU data region. Under **Websites** add **Inaway_Gallery** with domain `valdemarnielsen.github.io`.
2. Under **Edit** and **Tracking code**, find the public `data-website-id`. Paste only that value between the quotes of `umamiWebsiteId` in [gallery.js](gallery.js). Never put a password or API key in the repository. An empty value hides both the prompt and the footer setting.
3. After publishing, open **Statistik** or **Analytics** in the footer, agree to analytics, open a painting and try Zoom. Check **Realtime** in Umami. For trends, use **Overview** and set the date range. In **Events**, filter by an action and open **Properties** to see counts by **Maleri**. Both languages use the Danish title.

**Maleri åbnet** counts opening a painting or moving to another painting, including a direct link. It ignores gallery thumbnails that someone only scrolled past. **Zoom** counts entering magnification, once per zoom in from the full picture. **Udsnit vist** and **Foto skiftet** count thumbnail selections. **Hjemme hos jer** is the original event name for enlarged customer photos. It stays the same in Umami so you can compare counts over time.

**Klik på Instagram** counts clicks from a specific painting. **Instagram fra forsiden** counts the general profile links. **Link kopieret** and **Forespørgsel kopieret** count successful clipboard copies. These are signs of interest. They do not confirm a message or sale.

[insights.js](insights.js) loads Umami only on the production hostname and only after consent. A small prompt appears until the visitor chooses yes or no. Visitors can change their choice in the footer under **Statistik** or **Analytics**. Edit the prompt in [text.js](text.js). The figures exclude anyone who skips the setting, declines, uses supported privacy signals or blocks analytics. The site sends no enquiry text or URL parameters. If you change domains, update the hostname in that file and the existing website in Umami.

## Other changes

* Set `featured` in [gallery.js](gallery.js) to the id of the painting you want on the wall. A landscape image close to 7:5 fits well. The frame is a visual mockup and does not indicate the painting's real size. The room background is generated. The photo of the painting is separate.
* Change `instagram` in the same file to update all contact links. Use the account name without @.
* Edit the Danish and English artist introduction, contact text and labels in [text.js](text.js). The flag buttons remember the last selection. A link ending in `?lang=da` or `?lang=en` opens that language directly.
* [style.css](style.css) controls spacing, colours, typography and screen sizes. [index.html](index.html) contains the page structure. [main.js](main.js) handles interactions and layout. The signature is in [images/signature.svg](images/signature.svg).
* The local fonts are Cormorant Garamond and DM Sans. Their licences are in [fonts](fonts).
