export const ROLES = {
  USER: 'USER',
  TRUSTED: 'TRUSTED', 
  MODERATOR: 'MODERATOR',
  ADMIN: 'ADMIN'
} as const

export const XP_REWARDS = {
  THREAD_CREATE: 10,
  POST_CREATE: 5,
  LIKE_RECEIVED: 2,
  DAILY_LOGIN: 1,
} as const

export const LEVEL_THRESHOLDS = [0, 100, 250, 500, 1000, 2000, 4000, 8000, 15000, 30000]

export const RATE_LIMITS = {
  POSTS_PER_HOUR: 20,
  THREADS_PER_DAY: 5,
  MESSAGES_PER_HOUR: 10,
} as const

export const CONTENT_LIMITS = {
  THREAD_TITLE_MAX: 200,
  THREAD_CONTENT_MAX: 50000,
  POST_CONTENT_MAX: 20000,
  BIO_MAX: 500,
} as const

export const DEFAULT_CATEGORIES = [
  {
    name: 'Anime',
    slug: 'anime',
    description: 'Anime tartışmaları, öneriler ve incelemeler',
    icon: 'Play',
    color: '#f59e0b',
    children: [
      { name: 'Shounen', slug: 'shounen', icon: 'Sword' },
      { name: 'Seinen', slug: 'seinen', icon: 'Shield' },
      { name: 'Shoujo', slug: 'shoujo', icon: 'Heart' },
      { name: 'Josei', slug: 'josei', icon: 'Star' },
    ]
  },
  {
    name: 'Manga',
    slug: 'manga', 
    description: 'Manga okuma deneyimleri ve öneriler',
    icon: 'Book',
    color: '#8b5cf6',
  },
  {
    name: 'Teoriler',
    slug: 'theories',
    description: 'Anime/manga teorileri ve analiz',
    icon: 'Brain',
    color: '#06b6d4',
  },
  {
    name: 'Fan Sanatı',
    slug: 'fan-art',
    description: 'Çizimler, kostümler ve yaratıcı içerik',
    icon: 'Palette',
    color: '#ec4899',
  },
  {
    name: 'Haberler',
    slug: 'news',
    description: 'Anime ve manga haberleri',
    icon: 'Newspaper',
    color: '#ef4444',
  },
  {
    name: 'Genel',
    slug: 'general',
    description: 'Diğer konular ve sohbet',
    icon: 'MessageCircle',
    color: '#6b7280',
  }
]