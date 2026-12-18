/**
 * Returns the public portfolio URL for QR codes, sharing, and vCards.
 * Prevents local development hosts (localhost / 127.0.0.1 / private LAN IPs)
 * from appearing inside generated QR codes.
 */
export function getPublicPortfolioUrl(fallbackUrl) {
  if (typeof window === 'undefined' || !window.location) {
    return fallbackUrl;
  }

  const { hostname, origin } = window.location;
  const isLocalHost =
    hostname === 'localhost' ||
    hostname === '127.0.0.1' ||
    hostname === '0.0.0.0' ||
    hostname.endsWith('.local') ||
    /^192\.168\./.test(hostname) ||
    /^10\./.test(hostname) ||
    /^172\.(1[6-9]|2\d|3[01])\./.test(hostname);

  return isLocalHost ? fallbackUrl : origin;
}

/**
 * Shares the portfolio via the Native Web Share API on mobile & supported browsers,
 * with an automatic clipboard fallback for desktop browsers.
 */
export async function sharePortfolio({ title, text, url }) {
  const targetUrl =
    url || (typeof window !== 'undefined' ? window.location.href : '');

  if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
    try {
      await navigator.share({
        title,
        text,
        url: targetUrl,
      });
      return { status: 'shared' };
    } catch (error) {
      // Ignore user-initiated share sheet cancellation
      if (error && error.name === 'AbortError') {
        return { status: 'cancelled' };
      }
    }
  }

  // Fallback: copy URL to clipboard
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(targetUrl);
    return { status: 'copied', url: targetUrl };
  }

  return { status: 'unsupported', url: targetUrl };
}

export async function copyToClipboard(text) {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text);
    return true;
  }
  return false;
}
