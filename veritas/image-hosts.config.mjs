// Whitelist of remote hosts Next/Image is allowed to optimize.
// Add a publisher's image CDN host here before their thumbnails will render.
// We intentionally do NOT proxy or store the original images/articles —
// this only lets the <AppImage> component display a thumbnail inline.
export const imageHosts = [
  "images.unsplash.com",
  "static.reuters.com",
  "ichef.bbci.co.uk",
  "static01.nyt.com",
  "img.etimg.com",
  "gumlet.assettype.com",
  "www.thehindu.com",
  "cdn.cnn.com",
];
