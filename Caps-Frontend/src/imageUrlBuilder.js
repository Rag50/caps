// Caps-Frontend/src/imageUrlBuilder.js
import imageUrlBuilder from '@sanity/image-url';
import client from './sanity';

const builder = imageUrlBuilder(client);

export function urlFor(source) {
  return builder.image(source);
}

// Optimized image URL builder for mobile LCP performance
export function urlForOptimized(source, options = {}) {
  const {
    width = 1200,
    quality = 80,
    format = 'auto',
  } = options;

  return builder
    .image(source)
    .width(width)
    .quality(quality)
    .auto(format)
    .url();
}
