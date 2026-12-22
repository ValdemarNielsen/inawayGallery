# Inaway_Gallery

[Open in Danish](https://valdemarnielsen.github.io/inawayGallery/?lang=da) · [Open in English](https://valdemarnielsen.github.io/inawayGallery/?lang=en) · [Instagram](https://www.instagram.com/inaway_gallery/)

## Sådan retter du galleriet

1. Åbn [Pages CMS](https://app.pagescms.org/) med den mailadresse, du har fået invitationen på. Vælg **inawayGallery** og **Galleri**.
2. Åbn et maleri, eller tilføj et nyt under **Malerier**. Vælg et foto og skriv titlen. Du kan bruge JPG, PNG, WebP eller AVIF. Vælg et billede, du vil dele offentligt. Selve filen bliver offentlig, når du uploader den.
3. Vælg **Motiv** og **Salg**. Skriv eventuelt mål, fx **80 x 60** for 80 cm i bredden og 60 cm i højden. Under **Om maleriet** kan du skrive en kort tekst. Hvis du springer den engelske titel eller tekst over, vises den danske.
4. Træk maleriet op eller ned på listen. Det bestemmer rækkefølgen på mobilen og i billedviseren. På store skærme kan du også vælge **Kolonne på computer** og **Plads i kolonnen**. Vælg fx **Højre** og skriv **1** for at sætte det øverst til højre. Vælg **Automatisk** for at lade galleriet fordele billederne.
5. Gem med **Save**. Vent, mens GitHub udgiver ændringen, og se derefter [galleriet](https://valdemarnielsen.github.io/inawayGallery/).

**Er et maleri solgt?** Åbn det i listen, vælg **Solgt** under **Salg**, og gem. Behold billedet, så det stadig kan ses og deles. Vælg **Ingen markering** for at fjerne mærket.

## Owner setup

Sign in to [Pages CMS](https://app.pagescms.org/) with GitHub. Install its GitHub App on **Only select repositories** and select **ValdemarNielsen/inawayGallery** alone. Open the project on **main**. Under **Collaborators**, invite just the artist by email. She signs in using that email and does not need your password or a GitHub account. Use the free plan and Git storage. No access keys or editor email addresses go in this public repository.

[.pages.yml](.pages.yml) exposes only the painting list and the painting photo folder in the editor. The site code, contact settings and analytics are separate. GitHub Pages publishes the root of `main`. To recover an accidental change, use the GitHub history for the file and restore any missing photos too.

## Edit paintings manually

The form and the website both use [paintings.json](paintings.json). Upload photos to [src/assets/pictures](src/assets/pictures). Insert an object in the `paintings` list, separating objects with commas. Keep double quotes and leave out trailing commas. A minimal example is shown below.

```json
{
  "da": "Morgen",
  "en": "Morning",
  "status": "unmarked",
  "id": "morning",
  "image": "/src/assets/pictures/morning.jpg",
  "category": "abstract",
  "size": "80 × 60",
  "column": "right",
  "position": 1
}
```

* Use a unique `id` for manual entries. New CMS entries use `uid` automatically. Both work for share links, featured paintings and customer photos. Leave existing identifiers unchanged.
* Set `status` to `sold`, `available` or `unmarked`. Sold paintings remain interactive and hide the purchase enquiry.
* Set `category` to `abstract` or `figure`. The list controls phone and viewer order. On a three column screen choose `left`, `middle`, `right` or `auto`. An optional `position` starts at 1 for each chosen column. Ties follow list order. Out of range positions go at the end. Smaller layouts adapt automatically.
* Use `infoDa` and `infoEn` for public notes. Use `altDa` and `altEn` for screen reader descriptions. The optional `medium` object accepts `da` and `en` labels and defaults to acrylic.
* Enter width × height in **Mål i cm** in Pages CMS (`size` in the file), for example `80 x 60`. The painting viewer shows **80 × 60 cm**. A blank field displays “Ikke oplyst” or “Not listed”. The separate `pixels` field reserves space while the photo loads. Omit it for new work.
* For extra photographs use an array such as `"photos": ["/src/assets/pictures/edge.jpg"]`. The optional `detail` value, e.g. `"45% 36%"`, determines the centre of a magnified view of the original.

For a downloaded copy, open `index.html` and choose the adjacent `paintings.json` when prompted. Alternatively serve the folder with a local web server. The published website loads the file automatically. No build is needed.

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

Open the painting on the public site and select **Copy link** or **Kopiér link**. The link opens that painting in the current language, for example [Geometri](https://valdemarnielsen.github.io/inawayGallery/?painting=geometry&lang=da). Keep the painting's `id` or `uid` unchanged when updating its name or moving it in the gallery so existing links continue to work.

## Visitor statistics

1. Sign up for [Umami Cloud](https://cloud.umami.is/signup). Choose the free Hobby plan and EU data region. Under **Websites** add **Inaway_Gallery** with domain `valdemarnielsen.github.io`.
2. Under **Edit** and **Tracking code**, find the public `data-website-id`. Paste only that value between the quotes of `umamiWebsiteId` in [gallery.js](gallery.js). Never put a password or API key in the repository. An empty value hides both the prompt and the shield button.
3. After publishing, use the prompt or the shield next to the language flags to allow analytics, open a painting and try Zoom. Check **Realtime** in Umami. For trends, use **Overview** and set the date range. In **Events**, filter by an action and open **Properties** to see counts by **Maleri**. Both languages use the Danish title.

**Maleri åbnet** counts opening a painting or moving to another painting, including a direct link. It ignores gallery thumbnails that someone only scrolled past. **Zoom** counts entering magnification, once per zoom in from the full picture. **Udsnit vist** and **Foto skiftet** count thumbnail selections. **Hjemme hos jer** is the original event name for enlarged customer photos. It stays the same in Umami so you can compare counts over time.

**Klik på Instagram** counts clicks from a specific painting. **Instagram fra forsiden** counts the general profile links. **Link kopieret** and **Forespørgsel kopieret** count successful clipboard copies. These are signs of interest. They do not confirm a message or sale.

[insights.js](insights.js) loads Umami only on the production hostname and only after consent. A small prompt appears until the visitor chooses yes or no. Visitors can use the shield beside the language flags to change their choice. Edit the prompt in [text.js](text.js). The figures exclude anyone who skips the setting, declines, uses supported privacy signals or blocks analytics. The site sends no enquiry text or URL parameters. If you change domains, update the hostname in that file and the existing website in Umami.

## Other changes

* Set `featured` in [gallery.js](gallery.js) to the `id` or `uid` of the painting you want on the wall. A landscape image close to 7:5 fits well. The frame is a visual mockup and does not indicate the painting's real size. The room background is generated. The photo of the painting is separate.
* Change `instagram` in the same file to update all contact links. Use the account name without @.
* Edit the Danish and English artist introduction, contact text and labels in [text.js](text.js). The flag buttons remember the last selection. A link ending in `?lang=da` or `?lang=en` opens that language directly.
* [style.css](style.css) controls spacing, colours, typography and screen sizes. [index.html](index.html) contains the page structure. [main.js](main.js) handles interactions and layout. The signature is in [images/signature.svg](images/signature.svg).
* The local fonts are Cormorant Garamond and DM Sans. Their licences are in [fonts](fonts).
