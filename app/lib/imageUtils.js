export function getAbsoluteImageUrl(rawUrl) {
  if (!rawUrl) return null;
  // If URL already contains protocol, return as-is
  if (/^https?:\/\//i.test(rawUrl)) return rawUrl;
  // If url starts with // (protocol relative), prefix with https:
  if (/^\/\//.test(rawUrl)) return `https:${rawUrl}`;
  // Otherwise prefix with env variable if available
  const base = process.env.NEXT_PUBLIC_API_URL || "";
  // Make sure base does not end with slash and rawUrl starts with slash
  const normalizedBase = base.endsWith("/") ? base.slice(0, -1) : base;
  const normalizedUrl = rawUrl.startsWith("/") ? rawUrl : `/${rawUrl}`;
  return `${normalizedBase}${normalizedUrl}`;
}

// Try several shapes Strapi might use and return the best available url
export function getProductImageUrl(product, options = { preferThumbnail: false }) {
  if (!product) return null;

  const placeholder = "/images/placeholder.png";

  // 1) product.Image[0].url (flat shape)
  const flatImage = product?.Image && Array.isArray(product.Image) && product.Image[0];
  if (flatImage) {
    if (options.preferThumbnail && flatImage?.formats?.thumbnail?.url) {
      return getAbsoluteImageUrl(flatImage.formats.thumbnail.url);
    }
    if (flatImage?.url) return getAbsoluteImageUrl(flatImage.url);
  }

  // 2) product.Image?.data[0].attributes.url (Strapi default shape)
  const nestedImageData = product?.Image?.data && Array.isArray(product.Image.data) && product.Image.data[0];
  if (nestedImageData) {
    const attrs = nestedImageData.attributes || nestedImageData?.attributes;
    if (attrs) {
      if (options.preferThumbnail && attrs?.formats?.thumbnail?.url) {
        return getAbsoluteImageUrl(attrs.formats.thumbnail.url);
      }
      if (attrs?.url) return getAbsoluteImageUrl(attrs.url);
    }
  }

  // 3) product.attributes?.Image?.data[0]?.attributes?.url (more nested)
  const altNested = product?.attributes?.Image?.data && product.attributes.Image.data[0];
  if (altNested && altNested.attributes) {
    const attrs = altNested.attributes;
    if (options.preferThumbnail && attrs?.formats?.thumbnail?.url) {
      return getAbsoluteImageUrl(attrs.formats.thumbnail.url);
    }
    if (attrs?.url) return getAbsoluteImageUrl(attrs.url);
  }

  // 4) product.Image?.formats?.thumbnail?.url (sometimes image is object not array)
  if (product?.Image?.formats?.thumbnail?.url) {
    return getAbsoluteImageUrl(product.Image.formats.thumbnail.url);
  }

  // 5) product.attributes?.imageUrl or similar lightly typed property
  if (product?.imageUrl) return getAbsoluteImageUrl(product.imageUrl);
  if (product?.thumbnailUrl) return getAbsoluteImageUrl(product.thumbnailUrl);

  // Fallback
  return placeholder;
}
