How to add your photos & customize this New Year's Eve 2027 greeting
====================================================================

1. Put your photo files inside this `assets/` folder:
   - Letter frames (3 photos): e.g. photo1.jpg, photo2.jpg, photo3.jpg
   - Song photo strips (2 photos): e.g. strip1.jpg, strip2.jpg

2. Open `script.js` in the project root and edit the `CONFIG` object at the top:
   - `herName`: replace "[HER NAME]" with her name
   - `myName`: replace "[MY NAME]" with your name
   - `letter.text`: edit the letter (uses {{HER_NAME}} and {{MY_NAME}})
   - `letter.photos`: set each `src` to a relative path like `"assets/photo1.jpg"`
   - `flowers`: edit the 6 short notes
   - `song.title`, `song.artist`, `song.youtubeId`: paste only the YouTube video ID
     (for example, from https://youtu.be/abc123XYZ -> use `"abc123XYZ"`)
   - `song.photoStrips`: set each `src` to a relative path like `"assets/strip1.jpg"`
   - `wishes`: edit the wishes revealed by tapping the night sky

3. Leave any `src` as `""` to keep the styled "Add photo" placeholder.
4. All paths are relative so this works directly on GitHub Pages without any build step.
