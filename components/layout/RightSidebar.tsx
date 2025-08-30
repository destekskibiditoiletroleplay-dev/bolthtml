'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { TrendingUp, Hash, Plus, ExternalLink } from 'lucide-react'

const trendingTags = [
  { name: 'attack-on-titan', count: 234 },
  { name: 'demon-slayer', count: 189 },
  { name: 'one-piece', count: 156 },
  { name: 'jujutsu-kaisen', count: 143 },
  { name: 'chainsaw-man', count: 98 },
]

const quickActions = [
  { label: 'Yeni Konu Aç', href: '/thread/new', icon: Plus },
  { label: 'Fan Art Paylaş', href: '/thread/new?category=fan-art', icon: Plus },
]

export function RightSidebar() {
  return (
    <aside className="hidden xl:block w-72 space-y-6">
      {/* Quick Actions */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-medium">Hızlı İşlemler</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {quickActions.map((action) => (
            <Button
              key={action.href}
              asChild
              variant="outline"
              size="sm"
              className="w-full justify-start"
            >
              <a href={action.href}>
                <action.icon className="mr-2 h-4 w-4" />
                {action.label}
              </a>
            </Button>
          ))}
        </CardContent>
      </Card>

      {/* Trending Tags */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-medium flex items-center">
            <TrendingUp className="mr-2 h-4 w-4" />
            Trend Etiketler
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {trendingTags.map((tag, index) => (
              <div key={tag.name} className="flex items-center justify-between">
                <Badge variant="secondary" className="text-xs">
                  <Hash className="mr-1 h-3 w-3" />
                  {tag.name}
                </Badge>
                <span className="text-xs text-muted-foreground">{tag.count}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Discord Widget */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-medium">Discord Sunucumuz</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center space-y-3">
            <div className="bg-[#5865F2] text-white p-3 rounded-lg">
              <p className="text-sm font-medium">OtakuHub Discord</p>
              <p className="text-xs opacity-90">1,234 çevrimiçi üye</p>
            </div>
            <Button asChild variant="outline" size="sm" className="w-full">
              <a href="https://discord.gg/otakuhub" target="_blank" rel="noopener noreferrer">
                <ExternalLink className="mr-2 h-4 w-4" />
                Sunucuya Katıl
              </a>
            </Button>
          </div>
          
          {/* Discord widget placeholder */}
          <div className="mt-4 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
            <p className="text-xs text-muted-foreground text-center">
              Discord widget burada görünecek
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Recent Activity */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-medium">Son Aktiviteler</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3 text-sm">
            <div className="flex items-start space-x-2">
              <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0" />
              <div>
                <p className="text-muted-foreground">
                  <span className="font-medium text-foreground">@anime_lover</span> yeni bir teori paylaştı
                </p>
                <p className="text-xs text-muted-foreground">5 dakika önce</p>
              </div>
            </div>
            
            <div className="flex items-start space-x-2">
              <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0" />
              <div>
                <p className="text-muted-foreground">
                  <span className="font-medium text-foreground">@manga_reader</span> fan art yükledi
                </p>
                <p className="text-xs text-muted-foreground">12 dakika önce</p>
              </div>
            </div>
            
            <div className="flex items-start space-x-2">
              <div className="w-2 h-2 bg-purple-500 rounded-full mt-2 flex-shrink-0" />
              <div>
                <p className="text-muted-foreground">
                  Yeni manga bölümü: <span className="font-medium text-foreground">One Piece 1095</span>
                </p>
                <p className="text-xs text-muted-foreground">1 saat önce</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </aside>
  )
}