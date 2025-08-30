'use client'

import Link from 'next/link'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Progress } from '@/components/ui/progress'
import { 
  Calendar, 
  Users, 
  MessageCircle, 
  Heart, 
  Trophy,
  ExternalLink,
  MapPin,
  Link as LinkIcon
} from 'lucide-react'
import { formatDate, formatNumber } from '@/lib/utils/format'
import { getLevelProgress } from '@/lib/utils/xp'

interface ProfileCardProps {
  user: {
    id: string
    username: string
    displayName?: string
    avatar?: string
    bio?: string
    level: number
    xp: number
    title?: string
    joinedAt: string
    discordHandle?: string
    socialLinks?: Record<string, string>
    stats: {
      posts: number
      likes: number
      followers: number
      following: number
    }
    badges: Array<{
      id: string
      name: string
      icon: string
      color: string
    }>
  }
  isOwnProfile?: boolean
  isFollowing?: boolean
  onFollow?: () => void
  onMessage?: () => void
}

export function ProfileCard({ 
  user, 
  isOwnProfile = false, 
  isFollowing = false, 
  onFollow, 
  onMessage 
}: ProfileCardProps) {
  const levelProgress = getLevelProgress(user.xp)

  return (
    <div className="bg-white dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-800 overflow-hidden">
      {/* Cover Image */}
      <div className="h-32 bg-gradient-to-r from-purple-600 to-pink-600" />
      
      {/* Profile Content */}
      <div className="p-6 -mt-16 relative">
        {/* Avatar */}
        <div className="flex items-start justify-between mb-4">
          <Avatar className="h-24 w-24 border-4 border-white dark:border-gray-900">
            <AvatarImage src={user.avatar} />
            <AvatarFallback className="text-lg">
              {user.displayName?.[0]?.toUpperCase() || user.username[0]?.toUpperCase()}
            </AvatarFallback>
          </Avatar>
          
          {!isOwnProfile && (
            <div className="flex space-x-2 mt-8">
              <Button
                onClick={onFollow}
                variant={isFollowing ? "outline" : "default"}
                size="sm"
              >
                <Users className="mr-2 h-4 w-4" />
                {isFollowing ? 'Takibi Bırak' : 'Takip Et'}
              </Button>
              
              <Button onClick={onMessage} variant="outline" size="sm">
                <MessageCircle className="mr-2 h-4 w-4" />
                Mesaj
              </Button>
            </div>
          )}
        </div>

        {/* User Info */}
        <div className="space-y-3">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
              {user.displayName || user.username}
            </h1>
            <p className="text-gray-500 dark:text-gray-400">@{user.username}</p>
            {user.title && (
              <Badge variant="secondary" className="mt-1">
                <Trophy className="mr-1 h-3 w-3" />
                {user.title}
              </Badge>
            )}
          </div>

          {/* Level Progress */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600 dark:text-gray-400">Seviye {user.level}</span>
              <span className="text-gray-600 dark:text-gray-400">{user.xp} XP</span>
            </div>
            <Progress value={levelProgress} className="h-2" />
          </div>

          {/* Bio */}
          {user.bio && (
            <p className="text-gray-700 dark:text-gray-300 text-sm leading-relaxed">
              {user.bio}
            </p>
          )}

          {/* Social Links */}
          {(user.discordHandle || user.socialLinks) && (
            <div className="flex flex-wrap gap-2">
              {user.discordHandle && (
                <Badge variant="outline" className="text-xs">
                  <span className="text-[#5865F2] mr-1">Discord:</span>
                  {user.discordHandle}
                </Badge>
              )}
              
              {user.socialLinks && Object.entries(user.socialLinks).map(([platform, url]) => (
                <a
                  key={platform}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center"
                >
                  <Badge variant="outline" className="text-xs hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                    <LinkIcon className="mr-1 h-3 w-3" />
                    {platform}
                    <ExternalLink className="ml-1 h-3 w-3" />
                  </Badge>
                </a>
              ))}
            </div>
          )}

          {/* Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-gray-100 dark:border-gray-800">
            <div className="text-center">
              <div className="text-lg font-semibold text-gray-900 dark:text-white">
                {formatNumber(user.stats.posts)}
              </div>
              <div className="text-xs text-gray-500 dark:text-gray-400">Gönderi</div>
            </div>
            
            <div className="text-center">
              <div className="text-lg font-semibold text-gray-900 dark:text-white">
                {formatNumber(user.stats.likes)}
              </div>
              <div className="text-xs text-gray-500 dark:text-gray-400">Beğeni</div>
            </div>
            
            <div className="text-center">
              <div className="text-lg font-semibold text-gray-900 dark:text-white">
                {formatNumber(user.stats.followers)}
              </div>
              <div className="text-xs text-gray-500 dark:text-gray-400">Takipçi</div>
            </div>
            
            <div className="text-center">
              <div className="text-lg font-semibold text-gray-900 dark:text-white">
                {formatNumber(user.stats.following)}
              </div>
              <div className="text-xs text-gray-500 dark:text-gray-400">Takip</div>
            </div>
          </div>

          {/* Badges */}
          {user.badges.length > 0 && (
            <div className="space-y-2">
              <h3 className="text-sm font-medium text-gray-900 dark:text-white">Rozetler</h3>
              <div className="flex flex-wrap gap-2">
                {user.badges.map((badge) => (
                  <Badge
                    key={badge.id}
                    variant="outline"
                    style={{ borderColor: badge.color, color: badge.color }}
                    className="text-xs"
                  >
                    {badge.name}
                  </Badge>
                ))}
              </div>
            </div>
          )}

          {/* Join Date */}
          <div className="flex items-center text-sm text-gray-500 dark:text-gray-400 pt-2 border-t border-gray-100 dark:border-gray-800">
            <Calendar className="mr-2 h-4 w-4" />
            {formatDate(user.joinedAt)} tarihinde katıldı
          </div>
        </div>
      </div>
    </div>
  )
}