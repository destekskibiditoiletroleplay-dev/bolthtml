'use client'

import Link from 'next/link'
import { formatRelativeTime, formatNumber } from '@/lib/utils/format'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Heart, MessageCircle, Eye, Pin, Lock } from 'lucide-react'
import { cn } from '@/lib/utils'

interface ThreadCardProps {
  id: string
  title: string
  slug: string
  content: string
  author: {
    username: string
    displayName?: string
    avatar?: string
    level: number
  }
  category: {
    name: string
    slug: string
    color: string
  }
  tags: Array<{
    name: string
    color: string
  }>
  stats: {
    likes: number
    replies: number
    views: number
  }
  isPinned: boolean
  isLocked: boolean
  isFeatured: boolean
  createdAt: string
  lastPostAt: string
  className?: string
}

export function ThreadCard({ 
  id, 
  title, 
  slug, 
  content, 
  author, 
  category, 
  tags, 
  stats, 
  isPinned, 
  isLocked, 
  isFeatured,
  createdAt, 
  lastPostAt,
  className 
}: ThreadCardProps) {
  const truncatedContent = content.length > 200 ? `${content.substring(0, 200)}...` : content

  return (
    <div className={cn(
      "bg-white dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-800 p-6 hover:shadow-md transition-shadow duration-200",
      isFeatured && "ring-2 ring-purple-500 ring-opacity-50",
      className
    )}>
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-2">
            {isPinned && <Pin className="h-4 w-4 text-green-600" />}
            {isLocked && <Lock className="h-4 w-4 text-red-600" />}
            <Badge 
              variant="secondary" 
              style={{ backgroundColor: `${category.color}20`, color: category.color }}
              className="text-xs"
            >
              {category.name}
            </Badge>
          </div>
          
          <Link href={`/thread/${slug}`}>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white hover:text-purple-600 dark:hover:text-purple-400 transition-colors line-clamp-2">
              {title}
            </h3>
          </Link>
        </div>
      </div>

      {/* Content Preview */}
      <p className="text-gray-600 dark:text-gray-300 text-sm mb-4 line-clamp-3">
        {truncatedContent}
      </p>

      {/* Tags */}
      {tags.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-4">
          {tags.map((tag) => (
            <Badge key={tag.name} variant="outline" className="text-xs">
              #{tag.name}
            </Badge>
          ))}
        </div>
      )}

      {/* Author & Stats */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <Link href={`/profile/${author.username}`}>
            <Avatar className="h-8 w-8">
              <AvatarImage src={author.avatar} />
              <AvatarFallback>
                {author.displayName?.[0]?.toUpperCase() || author.username[0]?.toUpperCase()}
              </AvatarFallback>
            </Avatar>
          </Link>
          
          <div className="min-w-0">
            <Link href={`/profile/${author.username}`}>
              <p className="text-sm font-medium text-gray-900 dark:text-white hover:text-purple-600 dark:hover:text-purple-400 transition-colors">
                {author.displayName || author.username}
              </p>
            </Link>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              Seviye {author.level} • {formatRelativeTime(createdAt)}
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-4 text-sm text-gray-500 dark:text-gray-400">
          <div className="flex items-center space-x-1">
            <Heart className="h-4 w-4" />
            <span>{formatNumber(stats.likes)}</span>
          </div>
          
          <div className="flex items-center space-x-1">
            <MessageCircle className="h-4 w-4" />
            <span>{formatNumber(stats.replies)}</span>
          </div>
          
          <div className="flex items-center space-x-1">
            <Eye className="h-4 w-4" />
            <span>{formatNumber(stats.views)}</span>
          </div>
        </div>
      </div>

      {/* Last Activity */}
      <div className="mt-3 pt-3 border-t border-gray-100 dark:border-gray-800">
        <p className="text-xs text-gray-500 dark:text-gray-400">
          Son yanıt: {formatRelativeTime(lastPostAt)}
        </p>
      </div>
    </div>
  )
}