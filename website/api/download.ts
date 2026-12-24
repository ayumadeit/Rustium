import type { IncomingMessage, ServerResponse } from 'http';
import {
  type ArchId,
  RELEASES_PAGE_URL,
  detectArchFromHeaders,
  fetchLatestRelease,
} from './_releases.js';

const VALID_ARCHES = new Set<ArchId>(['arm64', 'armv7', 'x86', 'x86_64']);

export default async function handler(req: IncomingMessage, res: ServerResponse) {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.statusCode = 405;
    res.setHeader('Allow', 'GET, HEAD');
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({ error: 'Method not allowed' }));
    return;
  }

  const url = new URL(req.url ?? '/', 'http://localhost');
  const rawArch = (url.searchParams.get('arch') ?? 'auto').toLowerCase();

  const arch: ArchId =
    rawArch !== 'auto' && VALID_ARCHES.has(rawArch as ArchId)
      ? (rawArch as ArchId)
      : detectArchFromHeaders(req.headers);

  const release = await fetchLatestRelease();
  const asset = release.assets[arch] ?? release.assets.arm64;

  const destination = asset?.url ?? release.notesUrl ?? RELEASES_PAGE_URL;

  res.statusCode = 302;
  res.setHeader('Location', destination);
  res.setHeader('Cache-Control', 'public, s-maxage=120, stale-while-revalidate=300');
  res.setHeader('X-Rustium-Arch', arch);
  res.setHeader('X-Rustium-Version', release.version);
  res.end();
}
