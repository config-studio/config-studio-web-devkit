/**
 * Safe relative path encoding and preview URL construction for Web DevKit.
 */

export function encodeRelativePath(relPath) {
  if (!relPath || typeof relPath !== 'string') return '';
  const cleaned = relPath.replace(/\\/g, '/').replace(/^\/+/, '');
  if (!cleaned) return '';
  return cleaned
    .split('/')
    .filter((seg) => seg.length > 0 && seg !== '.')
    .map((seg) => encodeURIComponent(seg))
    .join('/');
}

export function normalizeDisplayPath(file) {
  const raw = (file && (file.path || file.name)) || '';
  return raw.replace(/\\/g, '/').replace(/^\/+/, '');
}

export function buildServerPreviewUrls(serverProcess, file, opts = {}) {
  const displayRel = normalizeDisplayPath(file);
  const encodedRel = encodeRelativePath(displayRel);
  const port = serverProcess?.port || 8095;
  const hostname =
    (typeof window !== 'undefined' && window.location && window.location.hostname) || '127.0.0.1';

  const rawProxy = serverProcess?.proxyUrl || '';
  const proxyBase = rawProxy ? (rawProxy.endsWith('/') ? rawProxy : `${rawProxy}/`) : '';
  const baseIframePath = proxyBase ? `${proxyBase}${encodedRel}` : `http://${hostname}:${port}/${encodedRel}`;

  let iframeUrl = baseIframePath;
  if (opts.bustCache) {
    const sep = iframeUrl.includes('?') ? '&' : '?';
    iframeUrl = `${iframeUrl}${sep}_t=${opts.timestamp || Date.now()}`;
  }

  const displayUrl = `http://${hostname}:${port}/${displayRel}`;
  const externalUrl =
    typeof window !== 'undefined' && window.location?.origin && baseIframePath.startsWith('/')
      ? new URL(baseIframePath, window.location.origin).href
      : baseIframePath;

  return {
    iframeUrl,
    displayUrl,
    externalUrl,
    encodedRel,
  };
}
