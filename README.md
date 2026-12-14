# Azfar Nabil's Portfolio: How To Guide

## 1. The basics

**See the website:** double-click `index.html`. It opens in your browser.

**Change something:**

1. Right-click the file, choose **Open with**, then Notepad or VS Code.
2. Change only the words or file names. Leave the `< >` tags around them.
3. Save (`Ctrl + S`).
4. Go back to the browser and refresh (`Ctrl + F5`).

Tip: copy the whole `portfolio` folder before a big change, so you can go back.

## 2. Which file is which

| File or folder | What it is |
| --- | --- |
| `index.html` | Home |
| `about.html` | About Me (with the card switch) |
| `education.html` | Education |
| `hobby.html` | Hobby |
| `achievement.html` | Achievement |
| `gallery.html` | Gallery |
| `contact.html` | Contact |
| `css/style.css` | Colours, sizes and layout |
| `js/main.js` | Clicks, clock, music player |
| `images/`, `video/`, `audio/` | Your photos, video and song |

## 3. The card switch (About Me)

Two photo cards overlap. **After** is on top and **Before** is underneath. Click and they swap places.

### Add your Before photo

1. Pick a tall (portrait) photo with you in the middle. About 3 wide by 4 tall fits best; other shapes get cropped.
2. Name it exactly `before.jpg`.
3. Put it in the `images` folder.
4. Refresh the page.

**Check the file name.** In File Explorer, turn on **View > Show > File name extensions**. The name must be `before.jpg`, not `before.jpg.jpg` or `before.jpeg`. An iPhone `.HEIC` photo will not show, so save it as JPG first.

### Change the After photo

Replace `images/after.jpg` with your new photo, using the same name.

### Change the words on the cards

In `about.html`, find these two lines and change the text between the tags:

```html
<span class="deck-label">After · 50 kg lost</span>
<span class="deck-label">Before · 130 kg</span>
```

Keep them short. A long label on the back card gets covered by the front card.

### Show Before first

In `about.html`:

1. On the After card, change `is-front` to `is-back`.
2. On the Before card, change `is-back` to `is-front`.
3. In the `<button class="deck" ...>` line, change `aria-label` to `Before photo on top. Switch to the After photo` (screen readers read this).

### Change how the cards look

Open `css/style.css` and search for `card stack`.

| To change | Edit this |
| --- | --- |
| Tilt of the cards | `rotate(6deg)` on `.is-front`, `rotate(-7deg)` on `.is-back` |
| How far apart they sit | `translate(10%, 8%)` and `translate(-10%, -8%)` (sideways, up or down) |
| Tilt when the mouse is over them | the `.deck:hover` line |
| White border | `border: 7px solid #fff;` |
| Size on a computer | `max-width: 420px` on `.deck-wrap` |
| Size on a small screen | search `.deck-wrap` again, further down (`340px`) |
| Speed | both `0.55s` in the `transition` line, and set `0.22s` to a bit under half of that |

### How it works

- `about.html` holds the two cards. One has the class `is-front`, the other `is-back`.
- `js/main.js` swaps those two classes when you click.
- `css/style.css` decides where a front card and a back card sit, so they slide to their new places.

Do not rename `deck`, `deck-card`, `is-front` or `is-back`, or the switch stops working. The script handles one card stack per page.

### If something is wrong

| Problem | Fix |
| --- | --- |
| Card says "Add images/before.jpg" | The photo is missing or the name is wrong |
| Clicking does nothing | Keep `<script src="js/main.js"></script>` near the bottom of `about.html`, and keep the class names above |
| Cards jump without sliding | Animations are off on your computer: **Settings > Accessibility > Visual effects > Animation effects** |
| Your change does not show | Save the file, then press `Ctrl + F5` |

## 4. Photos, video and music

**Home photo:** replace `images/image1.jpg`. (This does not change the About Me cards.)

**Achievement photos:** `images/achievement-1.webp`, `-2` and `-3`. To use a JPG instead, put it in `images` and change the file name in both places on that photo's line in `achievement.html`. Captions are in `<figcaption>`.

**Gallery photos:** `images/gallery-01` to `gallery-15`. To swap one, change the file name in both places on that photo's line in `gallery.html`. To add one, copy a whole `<figure> ... </figure>` block in `gallery.html`.

**Video:** the Gallery video is `video/azfar-flower-boy.mp4`. The picture shown before it plays is `images/flower-boy-poster.jpg`.

**Hobby photos:** `images/hobby-running.webp`, `hobby-cs2.webp`, `hobby-minecraft.png` and `hobby-flowers.webp`. To change one, put the new photo in `images` and change the file name (and the `alt` description) on that hobby's `<img>` line in `hobby.html`. If the new photo is cropped badly, edit or remove the `style="object-position: ..."` part on that line.

**Floating photos (Home):** in `js/main.js`, search `const count` to change how many there are, `const size` for how big and `const rise` for how fast. The photo is `images/hobby-flowers.webp` (search `love-photo` in `css/style.css`). To remove them, delete the `love-layer` line in `index.html`.

**Music:** put the song in `audio`, then change these lines at the top of `js/main.js`:

```js
const AUDIO_SRC = 'audio/stop-the-wedding.mp3';
const TRACK_TITLE = "Stop The Wedding";
const TRACK_ARTIST = 'The Mierul';
const START_AT = 36; // where the song begins, in seconds (36 = 0:36; use 0 for the start)
```

## 5. Words and details

**Page text:** open that page's `.html` file, search for the sentence and type over it.

**Contact:** in `contact.html`, each item has the link (`href`) and the text people see. Change both. For a phone number the link is `tel:+6` followed by the number without dashes.

**Education:** in `education.html`, each school is one `<li class="reveal"> ... </li>` block. Copy a block to add a school and edit the year, name and place.

**Footer name:** the "Made by" line is in all seven `.html` files. Change it in each one.

**Menu:** the menu appears twice in every `.html` file (top and bottom). If you add or remove a page, update both, in all files.

## 6. Colours

At the top of `css/style.css`:

| Name | Used for |
| --- | --- |
| `--bg` | Page background |
| `--accent-2` | Small pink headings |
| `--grad` | Big pink titles and buttons |
| `--accent` | Time bar, highlighted menu item, footer line, music player details |


## 7. Before you share or submit

- [ ] Check the phone number: Malaysian 011 numbers usually have 11 digits, and the one on the site has 10
- [ ] Add your high school years in `education.html`
- [ ] Delete the `images - Copy` folder (the website does not use it)

To send it: right-click the `portfolio` folder and compress it to a ZIP file.
