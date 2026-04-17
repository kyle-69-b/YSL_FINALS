/**
 * Product image map — maps image_key to actual image URLs.
 * In production these would be stored in /storage or a CDN.
 * Using placeholder images that match the YSL aesthetic.
 */
const PRODUCT_IMAGES = {
  y_edt: '/images/products/y_edt.png',
  y_edp: '/images/products/y_edp.png',
  libre:  '/images/products/libre.png',
  myslf:  '/images/products/myslf.png',
};
/**
 * Fallback placeholder for missing images.
 */
const PLACEHOLDER =
  'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="300" height="400" fill="%23181818"><rect width="300" height="400"/><text x="150" y="200" fill="%23333" font-size="14" text-anchor="middle">YSL</text></svg>';

/**
 * Get product image URL by key.
 */
export function getProductImage(key) {
  return PRODUCT_IMAGES[key] || PLACEHOLDER;
}

export default PRODUCT_IMAGES;
