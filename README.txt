YOUR BIRD PHOTOGRAPHY SITE
==========================

What's in this folder

  index.html    The site itself. Double-click it to see the site
                on your own computer. You never need to edit it.
  content.js    Your name, your About text and your list of photos.
                This is the only file you edit.
  photos        Your photos go in here.
  assets        Fonts and the little browser-tab icon. Leave as is.


1. MAKE IT YOURS
----------------

Open content.js in a plain text editor (Notepad on Windows; TextEdit
on a Mac, after choosing Format > Make Plain Text).

At the top, change "Your Name", the introduction, the About text,
your email and your links.

Save, then double-click index.html (or refresh it if it's already
open) to see the change.


2. ADD A PHOTO
--------------

a. Export a copy of the photo for the web: JPEG, about 2000 pixels
   on the long edge, quality around 80. That should come out between
   300 and 700 KB. Full-size camera files will make the site slow.

b. Give it a simple file name with no spaces, such as
   wood-duck-pond.jpg, and put it in the photos folder.

c. In content.js, copy one whole block from the photo list, from
   the { to the },  and paste it at the top of the list. Change the
   details:

     {
       file: "wood-duck-pond.jpg",
       bird: "Wood Duck",
       latin: "Aix sponsa",
       group: "Waterfowl",
       place: "Local pond",
       date: "2026-11-08",
       note: "A drake in fresh plumage, just after sunrise.",
     },

   Only "file" is required. Leave out any other line you don't want.
   The file name must match exactly, including capital letters and
   the ending (.jpg is not the same as .JPG once the site is online).

d. Save and refresh index.html.

The species list at the side builds itself from the "bird" and
"group" lines. Spell a bird the same way each time and its photos
are counted together. Use whatever groups make sense to you, or
leave "group" out everywhere for one plain alphabetical list.

When you've added your own photos, delete the twelve sample blocks
from content.js and the sample files from the photos folder.


3. PUT IT ONLINE FOR FREE WITH GITHUB PAGES
-------------------------------------------

You need a free GitHub account and Git installed on your computer.

a. On github.com, create a new repository.
     - Make it Public. Free accounts can only publish public ones.
     - Don't tick "Add a README" or any other starter file.
     - The name decides your address:
         a repository called  USERNAME.github.io
           gives you  https://USERNAME.github.io
         any other name, such as  birds
           gives you  https://USERNAME.github.io/birds/

b. Open a terminal in this folder and run, one line at a time
   (swap in your own user name and repository name):

     git init -b main
     git add .
     git commit -m "First version of my bird site"
     git remote add origin https://github.com/USERNAME/REPOSITORY.git
     git push -u origin main

c. On GitHub, open the repository, then Settings > Pages. Under
   "Build and deployment", set Source to "Deploy from a branch",
   choose the main branch and the / (root) folder, and save.

The site is live a minute or two later. The Pages settings screen
shows the address.


4. UPDATE IT LATER
------------------

Add photos or edit content.js in this folder, check the result by
opening index.html, then:

     git add .
     git commit -m "Add heron photos"
     git push

The live site updates itself a minute or so after each push.

Good to know

  - Everything in a public repository can be downloaded by anyone,
    so only put web-sized copies of your photos in this folder,
    never your full-size originals.
  - A GitHub Pages site can be up to 1 GB. At around 500 KB a
    photo that is room for well over a thousand.
  - The empty file called .nojekyll tells GitHub to publish the
    folder exactly as it is. Leave it in place. (It's hidden by
    default on Mac and Linux.)


IF SOMETHING LOOKS WRONG
------------------------

The page says the photo list couldn't be read
    A comma or quote mark is missing in content.js. Compare the
    block you last changed with the one above it.

A photo shows as an empty grey box
    The file name in content.js doesn't match the file in the
    photos folder. Check spelling, capitals and the ending.

It works on my computer but a photo is missing online
    Almost always capital letters: Heron.JPG and heron.jpg are
    different files on the web.


The fonts are Alegreya and Alegreya Sans by Juan Pablo del Peral,
free to use under the SIL Open Font License (see assets/fonts).
