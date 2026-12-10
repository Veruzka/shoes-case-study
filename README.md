# Twinkle Toes · Music Shoes case study

A 13-page case study of the Tangible UIs shoe project, in the same format as the Thread Lamp case study (top bar, page counter, side dots, arrow keys).

## Files
- `index.html`: all the slide text. Each page starts with a comment like `<!-- ============ 08 MAKING THE SHOE ============ -->`.
- `styles.css`: the look (colours, fonts, layout).
- `main.js`: builds the page labels and side dots, and fills in the videos.
- `assets/img/`: pictures (WebP). `assets/video/`: the poster loop and the first-prototype demo.

## How to add the photos and videos
Open `main.js`. At the top is a list called `MEDIA`. Each entry is one dashed box on the page:
- `teamWorking`: video, page 4 (Bodystorming)
- `wearing`: video, page 8 (Making the shoe, big box on the right)
- `photoPrint`, `photoFirstDevice`, `photoOther`: photos, page 8 (second row)
- `photoFinal`, `photoWearing`: photos, page 10 (Final prototype)
- `peopleUsing`: video, page 11 (Testing with people)

Fill in one of these:
- Photo: `image: "assets/img/your-photo.jpg"` (put the file in `assets/img/` first).
- Video: `video: "assets/video/your-file.mp4"` (plays muted and looping; keep it under about 10 MB), or `youtubeId: "abc123"` (the part after `watch?v=`).
- You can also change `label`, the text shown in the box.

Left empty, the page shows a dashed "coming soon" box.

## How to add the final conclusions
In `index.html`, find `EDIT: replace this box with your final conclusions` (page 13) and replace the text in that box.

## How to change a page title or text
Edit the text in `index.html`. The small grey label above each slide comes from `data-title="..."` on that page.

## Writing rules used
- Never "shoes that turn movement into sound". The framing is "TUI as improv": the shoe is a scene partner, the other person is the real partner.
- No em dashes.
