// Best-effort in-memory rate limiter (sliding window).
//
// NOTE: on serverless each instance has its own memory, so this slows down
// casual abuse but is not a hard guarantee. It is paired with Argon2id
// (expensive to brute-force) and generic error messages. For strict limits,
// put a store like Upstash/Vercel KV in front of this same interface.
const buckets = new Map<string, number[]>();

/**
 * Returns true when the action is allowed, false when the limit is hit.
 * @param key      Bucket key, e.g. `signup:1.2.3.4`
 * @param limit    Max actions allowed inside the window
 * @param windowMs Window length in milliseconds
 */
export function rateLimit(key: string, limit: number, windowMs: number): boolean {
  const now = Date.now();
  const hits = (buckets.get(key) ?? []).filter((t) => now - t < windowMs);
  if (hits.length >= limit) {
    buckets.set(key, hits);
    return false;
  }
  hits.push(now);
  buckets.set(key, hits);
  // Keep the map from growing without bound on long-running dev servers.
  if (buckets.size > 10_000) {
    for (const [k, v] of buckets) {
      if (v.every((t) => now - t >= windowMs)) buckets.delete(k);
    }
  }
  return true;
}

/** Best-effort client IP from proxy headers (Vercel sets x-forwarded-for). */
export function clientIp(req: Request): string {
  const fwd = req.headers.get('x-forwarded-for');
  if (fwd) return fwd.split(',')[0].trim();
  return req.headers.get('x-real-ip') ?? 'unknown';
}