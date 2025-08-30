import { Redis } from '@upstash/redis'

let redis: Redis

if (process.env.REDIS_URL) {
  redis = new Redis({
    url: process.env.REDIS_URL,
    token: process.env.REDIS_TOKEN!,
  })
} else {
  // Fallback to memory cache for development
  const cache = new Map()
  
  redis = {
    get: async (key: string) => cache.get(key),
    set: async (key: string, value: any, options?: any) => {
      cache.set(key, value)
      if (options?.ex) {
        setTimeout(() => cache.delete(key), options.ex * 1000)
      }
      return 'OK'
    },
    del: async (key: string) => cache.delete(key),
    exists: async (key: string) => cache.has(key) ? 1 : 0,
  } as any
}

export { redis }

export const cacheKeys = {
  user: (id: string) => `user:${id}`,
  thread: (id: string) => `thread:${id}`,
  category: (id: string) => `category:${id}`,
  trending: () => 'trending:tags',
  stats: () => 'site:stats',
}