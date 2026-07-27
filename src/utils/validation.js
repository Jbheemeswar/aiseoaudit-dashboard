/**
 * Validates if a URL has valid http:// or https:// protocol
 * @param {string} url - The URL to validate
 * @returns {boolean} - True if valid, false otherwise
 */
export const isValidUrl = (url) => {
  if (!url || typeof url !== 'string') {
    return false;
  }
  try {
    const urlObj = new URL(url);
    return urlObj.protocol === 'http:' || urlObj.protocol === 'https:';
  } catch {
    return false;
  }
};

/**
 * Validates if a value is a valid crawl depth (1-10)
 * @param {number} depth - The crawl depth value
 * @returns {boolean} - True if valid, false otherwise
 */
export const isValidCrawlDepth = (depth) => {
  if (typeof depth !== 'number') {
    return false;
  }
  return Number.isInteger(depth) && depth >= 1 && depth <= 10;
};

/**
 * Validates API key is not empty
 * @param {string} apiKey - The API key
 * @returns {boolean} - True if not empty, false otherwise
 */
export const isValidApiKey = (apiKey) => {
  if (!apiKey || typeof apiKey !== 'string') {
    return false;
  }
  return apiKey.trim().length > 0;
};
