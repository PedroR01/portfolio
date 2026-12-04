type RateLimitEntry = number[];

const ipRequests = new Map<string, RateLimitEntry>();

// Tope de claves en memoria: evita que un flood de IPs distintas haga crecer el Map sin límite.
const MAX_TRACKED_KEYS = 5_000;

type RateLimitOptions = {
    limit: number;
    windowMs: number;
};

function pruneExpiredEntries(windowStart: number) {
    for (const [key, timestamps] of ipRequests) {
        if (timestamps.every((ts) => ts <= windowStart)) ipRequests.delete(key);
    }
}

/**
 * Rate limit en memoria por instancia. En despliegues serverless cada instancia
 * tiene su propio Map, así que es una defensa básica, no un límite global.
 */
export function isRateLimited(ip: string, options: RateLimitOptions): boolean {
    const { limit, windowMs } = options;
    const now = Date.now();
    const windowStart = now - windowMs;

    if (ipRequests.size >= MAX_TRACKED_KEYS) {
        pruneExpiredEntries(windowStart);
        // Si sigue lleno tras podar, se descarta la clave más antigua (orden de inserción del Map).
        if (ipRequests.size >= MAX_TRACKED_KEYS) {
            const oldestKey = ipRequests.keys().next().value;
            if (oldestKey !== undefined) ipRequests.delete(oldestKey);
        }
    }

    const current = ipRequests.get(ip) ?? [];
    const recent = current.filter((ts) => ts > windowStart);

    recent.push(now);
    ipRequests.set(ip, recent);

    return recent.length > limit;
}
