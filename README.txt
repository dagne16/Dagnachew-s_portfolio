PORTFOLIO SITE - FILES
======================
index.html            the page structure (HTML)
css/style.css         all the design (CSS)
js/config.js          *** THE FILE YOU EDIT ***: your name/phone/email/Telegram, social links,
                      your WORKS (videos + designs) and your PRICES for the chat assistant
js/main.js            the behaviour (intro animation, pages, video wall, chat). Normally not edited.
assets/videos/        *** YOUR VIDEOS *** - 6 labeled placeholders: video-1.mp4 ... video-6.mp4
assets/thumbs/        *** YOUR THUMBNAILS + DESIGN IMAGES *** - placeholders: video-1.jpg ... design-4.png
assets/media/         the intro video, TV picture, your face picture and the sample preview clip
build.py              makes one single HTML file in dist/ (python3 build.py)

HOW TO USE
----------
- Open index.html in a browser, or upload the whole folder to any web host
  (Netlify, GitHub Pages, your own hosting). Keep the folder structure the same.
- Add videos: see PLACEHOLDERS.txt (replace the placeholder files, same names)
- Need ONE file instead (for example to share as a single page)? Run:  python3 build.py
  and use dist/portfolio-single.html  (videos are embedded, so keep them small).

VIDEOS (originals can be any size, e.g. over 100 MB)
----------------------------------------------------
GitHub blocks files over 100 MB and warns over 50 MB, so the ORIGINALS never go online:
1. Create a folder  originals/  next to index.html and put your big videos in it (it is in .gitignore).
2. python3 make-web-videos.py   -> writes small web versions + 5-second previews to assets/videos/
   (each web video is kept under 40 MB; the script tells you if one cannot fit)
3. Add the video to js/config.js (see the examples in that file), then upload the site to GitHub.
For long videos that stay too big (more than about 4 to 5 minutes), use YouTube/Vimeo or a CDN:
upload the files there and set   var CDN='https://your-cdn-address/';   in js/config.js (CDN files go in a "videos" folder).
