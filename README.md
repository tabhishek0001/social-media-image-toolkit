# Social Image Toolkit

A responsive, browser-based editor for creating platform-ready images. Source images are processed locally in the browser; the toolkit does not upload selected files to an application server.

## Features
- Instagram post, Story and Reel presets; Facebook post and cover; LinkedIn post and banners; YouTube thumbnail and channel art.
- Custom dimensions up to 10,000 × 10,000 pixels with optional locked aspect ratio.
- Cover/contain fitting, zoom, horizontal and vertical positioning.
- Text overlays with font size, weight, alignment, color, vertical position and shadow.
- PNG, JPEG and WebP export.
- Batch resize multiple images and download a ZIP, including the same text overlay and image settings.
- Light-first interface with persistent dark mode and responsive mobile layout.
- SEO landing pages for platform-specific resizing and batch workflows.

## Run locally
Open `index.html` in a modern browser or serve this folder with a static HTTP server. No build step is required. ZIP export uses JSZip from jsDelivr; Google Fonts and JSZip CDN requests require an internet connection.

## Privacy and limitations
- Images are decoded and processed in the browser; selected image files are not sent to an application backend.
- Batch ZIP export requires JSZip CDN access.
- Large images and large batches can use substantial device memory.
- This is a raster editor and does not preserve editable layers or vector source data.
- Presets are common canvas sizes, not a guarantee of current platform safe areas or display behavior.
- Browser/device memory and image decoder limits still apply to large dimensions.

## SEO pages
- Instagram image resizer
- Facebook image resizer
- LinkedIn image resizer
- YouTube thumbnail maker
- Batch social image resizer
- Custom social image resizer

## Deployment
Publish the repository root with GitHub Pages. The sitemap is available at `/sitemap.xml`.

## License
No license has been specified yet.
