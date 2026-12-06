/* ------------------------------------------------------------------
   THIS IS THE ONLY FILE YOU NEED TO EDIT.

   Open it in any plain text editor (Notepad on Windows, TextEdit on
   Mac in plain-text mode). Change the words between the "quotes",
   save, then refresh index.html in your browser to see the result.

   Two rules keep it working:
     1. Keep the quotes around your text.
     2. Keep the comma at the end of each line.
------------------------------------------------------------------- */


/* ---------- 1. ABOUT YOU ---------- */

window.SITE = {

  // The big name at the top of the site.
  title: "Daniel Kenney",

  // One or two sentences under your name.
  intro: "Birds I've photographed, close to home and further afield.",

  // The About section at the bottom. Leave an empty line between
  // paragraphs. Use backticks (`) around this one, not quotes.
  about: `I recently picked up bird photography during my move up north to Davis for Law School. 
  Feel free to reach out or send me any of your own awesome pictures`,

  // Your email address, or "" to hide the email link.
  email: "danielkenney99@yahoo.com",

  // Links to your other pages. Delete the lines you don't want.
  // links: [
  //   { label: "eBird profile", url: "https://ebird.org/profile/yourprofile" }
  // ],

};


/* ---------- 2. YOUR PHOTOS ----------

   One block per photo. The photo file itself goes in the "photos"
   folder. Photos appear on the site in the order they are listed
   here, so put your newest at the top.

   file   the file name, exactly as it is in the photos folder
   bird   the common name                       (optional)
   latin  the scientific name                   (optional)
   group  a family or type, e.g. "Raptors"      (optional)
   place  where you took it                     (optional)
   date   as "2026-05-14", or just "2026-05"    (optional)
   note   a sentence about the shot             (optional)

   To add a photo: copy one whole block, from { to },  paste it at
   the top of the list, and change the details.

   The twelve below are samples. Replace them with your own.
------------------------------------------------------------------- */

window.PHOTOS = [

  {
    file: "Dark-eyed-Junco.jpeg",
    bird: "Dark-eyed Junco",
    latin: "Junco hyemalis",
    group: "Sparrows",
    place: "UC Davis campus",
    date: "2026-12-06",
    note: "An Oregon-form adult foraging in fallen autumn leaf litter beside a parked bike.",
  },
  {
    file: "California-Scrub-Jay.jpeg",
    bird: "California Scrub-Jay",
    latin: "Aphelocoma californica",
    group: "Jays, Magpies & Crows",
    place: "ARC Pavilion, UC Davis",
    date: "2026-11-24",
    note: "Perched atop the bus stop sign beneath the live oaks, keeping a bold lookout.",
  },
  {
    file: "Wild-Turkey.jpeg",
    bird: "Wild Turkey",
    latin: "Meleagris gallopavo",
    group: "Grouse, Quail & Allies",
    place: "Mondavi Center, UC Davis",
    date: "2026-10-23",
    note: "A campus rafter strolling the walkway, with bearded toms fanning their tail feathers.",
  },
  {
    file: "Black-Phoebe.jpeg",
    bird: "Black Phoebe",
    latin: "Sayornis nigricans",
    group: "Tyrant Flycatchers",
    place: "UC Davis Arboretum",
    date: "2026-10-28",
    note: "Perched low on an overhanging branch above the water, scanning for passing insects.",
  },
  {
    file: "Double-crested-cormorant.jpeg",
    bird: "Double-crested Cormorant",
    latin: "Nannopterum auritum",
    group: "Cormorants & Anhingas",
    place: "UC Davis Arboretum",
    date: "2026-12-06",
    note: "Perched on low overhanging branches above the water with wings spread wide to dry in the sun.",
  }
  
];
