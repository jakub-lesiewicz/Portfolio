# JL — 3D Artist & Motion Designer Portfolio

A responsive, dark, animation-first portfolio designed for GitHub Pages.

## Quick start

1. Unzip the folder.
2. Open `index.html` in a browser to preview (some browsers restrict local video playback; use a local development server if needed).
3. Replace the sample text and links in `content.js`.
4. Add your media to `assets/videos/` and `assets/images/`.
5. Replace the logo placeholder at `assets/logo/logo.svg` with your corrected SVG.
6. Add your CV as `assets/cv.pdf`.
7. Push the folder contents to a GitHub repository and enable GitHub Pages in **Settings → Pages**.

## Add your logo

The placeholder file is `assets/logo/logo.svg`. Replace it with your corrected SVG, keeping the same filename. The logo is referenced in the header, footer and favicon.

## Add videos: local MP4 or YouTube

Edit `content.js`. Each video project has:
- `videoSource`: `"local"` or `"youtube"`
- `videoUrl`: local path such as `"assets/videos/showreel.mp4"`, or a YouTube URL / video ID
- `poster`: optional preview image path

Local MP4 example:
```js
videoSource: "local",
videoUrl: "assets/videos/showreel.mp4"
```

YouTube example:
```js
videoSource: "youtube",
videoUrl: "https://www.youtube.com/watch?v=YOUR_VIDEO_ID"
```

YouTube videos open in the same widescreen project viewer using YouTube's privacy-enhanced embed domain. The YouTube player supplies its own controls and fullscreen button. Local MP4 videos use the browser's native controls, including play/pause and fullscreen.

## Preview behaviour

Local project previews are muted, loop and start when their cards approach the viewport. They pause when scrolled out of view. The click-through viewer plays the selected project with sound enabled by default through native controls. Browser autoplay policies may require the visitor to press Play.

## Replace project content

Update `PORTFOLIO.projects`, `PORTFOLIO.showreel`, `PORTFOLIO.visuals`, `PORTFOLIO.experience` and `PORTFOLIO.skills` in `content.js`. Keep each project's `id` unique.

## Suggested media layout

```text
assets/
  logo/logo.svg
  videos/showreel.mp4
  videos/animation-01.mp4
  videos/animation-02.mp4
  videos/animation-03.mp4
  videos/animation-04.mp4
  images/showreel-poster.jpg
  images/animation-01.jpg
  images/visual-01.jpg
  ...
  cv.pdf
```

## GitHub Pages notes

- Use compressed H.264 MP4 files, ideally 1080p or lower where appropriate.
- Keep the repository reasonably small. For large video files or a high-traffic showreel, use YouTube or another video host instead of committing heavy MP4s.
- YouTube embeds can show YouTube interface elements; this is controlled by YouTube.
- Update the placeholder email and social URLs before publishing.

## Customisation

The main design tokens are at the top of `style.css`. The accent colour is `--accent`; background is `--bg`.


## Logo display fix
The same `assets/logo/logo.svg` is used in the header, landing hero and footer. The text initials are only a fallback if the SVG cannot load; they no longer display beside a successfully loaded SVG. Replace the SVG at that exact path and keep the filename `logo.svg`.


## Automatic video thumbnails and hover previews

For local MP4 projects, the site uses the video's first decoded frame as its thumbnail automatically. You do not need to create a JPG poster for every project. If you want a custom thumbnail later, set the project's optional `poster` property to an image path, for example:

```js
poster: "assets/images/my-custom-poster.jpg"
```

Remove the `poster` property or set it to an empty string to use the automatic video frame again. The showreel poster can be customised in `index.html` on its `<video>` element.

On desktop, hovering over a local-video preview plays it muted; moving the pointer away pauses and resets it. Clicking still opens the project popup. On touch devices, tap opens the popup directly.

## Change the accent colour

At the very top of `style.css`, edit the `--accent` value in `:root`:

```css
--accent: #c5c7cc;
```

The current accent is a neutral light grey. Choose any CSS colour (hex, rgb or hsl) to change it across the site.
