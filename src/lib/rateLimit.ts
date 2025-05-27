
type RateLimitStore = {
  [key: string]: {
    count: number;
    resetTime: number;
  };
};

const store: RateLimitStore = {};

export function rateLimit(key: string, limit: number = 60, windowMs: number = 60000): boolean {
  const now = Date.now();
  const windowStart = now - windowMs;

  // Clean up old entries
  Object.keys(store).forEach(k => {
    if (store[k].resetTime < windowStart) {
      delete store[k];
    }
  });

  // Initialize or update rate limit entry
  if (!store[key]) {
    store[key] = {
      count: 1,
      resetTime: now + windowMs
    };
    return true;
  }

  if (store[key].count >= limit) {
    return false;
  }

  store[key].count++;
  return true;
}
