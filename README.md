# Maryam — Portfolio Site

A single-page, animated portfolio for graphic design + video editing work.
Concept: an editing timeline / contact sheet — a scrubber, a filmstrip gallery,
a toolkit "timeline," and an ambient timecode reflect scroll position.

## Instagram content

The portfolio uses locally saved thumbnails and the profile photo from
the public `@by_marymz` profile. The ten work cards and six feed tiles
link to their original Instagram Reels; playback stays on Instagram.
The hero uses the cover image from the requested February 10 Reel.
To update the posts, edit the `POSTS` array in `script.js` and replace
the matching files in `assets/instagram/`.

### Toolkit row
Edit the `TOOLKIT` array in `script.js` to match the software you actually use.

### Contact details
Update the email address and social links in the `#contact` section of `index.html`.

## Running it
Just open `index.html` in a browser — no build step, no dependencies to install.
For best results (some browsers restrict local file access),
serve it locally:
```
python -m http.server 8000
```
then visit `http://localhost:8000`.

## Files
```
index.html      structure
styles.css      all design tokens + styling
script.js       content data + interactions
assets/         artwork, including local Instagram profile and Reel thumbnails
```
