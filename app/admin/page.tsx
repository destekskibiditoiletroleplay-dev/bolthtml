'use client'

import { useState } from 'react'
import { MainLayout } from '@/components/layout/MainLayout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import {
  Users,
  MessageCircle,
  Flag,
  TrendingUp,
  Settings,
  Shield,
  Trophy,
  Tag,
  Plus,
  Edit,
  Trash,
  Eye,
  EyeOff
} from 'lucide-react'
import { formatNumber } from '@/lib/utils/format'

// Mock admin data
const adminStats = {
  totalUsers: 12456,
  totalThreads: 3421,
  totalPosts: 15678,
  pendingReports: 8,
  activeUsers24h: 892,
  newUsersToday: 23
}

const pendingReports = [
  {
    id: '1',
    type: 'post',
    reason: 'Spam',
    description: 'Aynı mesajı birden fazla kez paylaştı',
    reporter: 'user123',
    target: 'spammer_user',
    createdAt: '2024-01-15T10:30:00Z',
    status: 'PENDING'
  },
  {
    id: '2', 
    type: 'thread',
    reason: 'İçerik kurallarına aykırı',
    description: 'Spoiler uyarısı olmadan major plot twist paylaştı',
    reporter: 'anime_fan',
    target: 'spoiler_user',
    createdAt: '2024-01-15T09:15:00Z',
    status: 'PENDING'
  }
]

const userManagement = [
  {
    id: '1',
    username: 'theory_master',
    displayName: 'Teori Ustası',
    email: 'theory@example.com',
    role: 'TRUSTED',
    level: 12,
    postsCount: 234,
    joinedAt: '2023-06-15T00:00:00Z',
    lastSeen: '2024-01-15T14:30:00Z',
    isBanned: false
  },
  {
    id: '2',
    username: 'art_ninja', 
    displayName: 'Sanat Ninjası',
    email: 'art@example.com',
    role: 'USER',
    level: 8,
    postsCount: 145,
    joinedAt: '2023-08-20T00:00:00Z',
    lastSeen: '2024-01-15T13:22:00Z',
    isBanned: false
  }
]

export default function AdminDashboard() {
  const [selectedReport, setSelectedReport] = useState<string | null>(null)
  const [newBadge, setNewBadge] = useState({ name: '', description: '', icon: 'Trophy', color: '#6366f1' })

  return (
    <MainLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Admin Paneli
          </h1>
          <Badge variant="secondary">Admin</Badge>
        </div>

        {/* Stats Overview */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Toplam Kullanıcı</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{formatNumber(adminStats.totalUsers)}</div>
              <p className="text-xs text-muted-foreground">
                +{adminStats.newUsersToday} bugün
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Toplam Konu</CardTitle>
              <MessageCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{formatNumber(adminStats.totalThreads)}</div>
              <p className="text-xs text-muted-foreground">
                {formatNumber(adminStats.totalPosts)} gönderi
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Bekleyen Şikayetler</CardTitle>
              <Flag className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-orange-600">{adminStats.pendingReports}</div>
              <p className="text-xs text-muted-foreground">
                İnceleme bekliyor
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Admin Tabs */}
        <Tabs defaultValue="reports" className="w-full">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="reports">
              <Flag className="mr-2 h-4 w-4" />
              Şikayetler
            </TabsTrigger>
            <TabsTrigger value="users">
              <Users className="mr-2 h-4 w-4" />
              Kullanıcılar
            </TabsTrigger>
            <TabsTrigger value="badges">
              <Trophy className="mr-2 h-4 w-4" />
              Rozetler
            </TabsTrigger>
            <TabsTrigger value="categories">
              <Tag className="mr-2 h-4 w-4" />
              Kategoriler
            </TabsTrigger>
            <TabsTrigger value="settings">
              <Settings className="mr-2 h-4 w-4" />
              Ayarlar
            </TabsTrigger>
          </TabsList>

          <TabsContent value="reports" className="space-y-4 mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Bekleyen Şikayetler</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {pendingReports.map((report) => (
                    <div key={report.id} className="border border-gray-200 dark:border-gray-800 rounded-lg p-4">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <Badge variant="outline" className="mb-2">
                            {report.type === 'post' ? 'Gönderi' : 'Konu'}
                          </Badge>
                          <h3 className="font-medium text-gray-900 dark:text-white">
                            {report.reason}
                          </h3>
                          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                            {report.description}
                          </p>
                        </div>
                        
                        <div className="flex space-x-2">
                          <Button size="sm" variant="outline">
                            İncele
                          </Button>
                          <Button size="sm" variant="destructive">
                            Sil
                          </Button>
                          <Button size="sm" variant="ghost">
                            Reddet
                          </Button>
                        </div>
                      </div>
                      
                      <div className="text-xs text-gray-500 dark:text-gray-400">
                        Şikayet eden: @{report.reporter} • Hedef: @{report.target}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="users" className="space-y-4 mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Kullanıcı Yönetimi</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {userManagement.map((user) => (
                    <div key={user.id} className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-800 rounded-lg">
                      <div className="flex items-center space-x-4">
                        <div>
                          <h3 className="font-medium text-gray-900 dark:text-white">
                            {user.displayName || user.username}
                          </h3>
                          <p className="text-sm text-gray-500 dark:text-gray-400">
                            @{user.username} • {user.email}
                          </p>
                          <div className="flex items-center space-x-2 mt-1">
                            <Badge variant="outline" className="text-xs">
                              {user.role}
                            </Badge>
                            <Badge variant="secondary" className="text-xs">
                              Seviye {user.level}
                            </Badge>
                            <span className="text-xs text-gray-500">
                              {user.postsCount} gönderi
                            </span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex space-x-2">
                        <Button size="sm" variant="outline">
                          <Edit className="mr-1 h-4 w-4" />
                          Düzenle
                        </Button>
                        <Button size="sm" variant="outline">
                          <Shield className="mr-1 h-4 w-4" />
                          Yetki Ver
                        </Button>
                        {user.isBanned ? (
                          <Button size="sm" variant="outline">
                            <Eye className="mr-1 h-4 w-4" />
                            Yasağı Kaldır
                          </Button>
                        ) : (
                          <Button size="sm" variant="destructive">
                            <EyeOff className="mr-1 h-4 w-4" />
                            Yasakla
                          </Button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="badges" className="space-y-4 mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Rozet Yönetimi</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {/* Create New Badge */}
                  <div className="border border-gray-200 dark:border-gray-800 rounded-lg p-4">
                    <h3 className="font-medium mb-4">Yeni Rozet Oluştur</h3>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <Label htmlFor="badge-name">Rozet Adı</Label>
                        <Input
                          id="badge-name"
                          value={newBadge.name}
                          onChange={(e) => setNewBadge({...newBadge, name: e.target.value})}
                          placeholder="Örn: Manga Ustası"
                        />
                      </div>
                      
                      <div>
                        <Label htmlFor="badge-color">Renk</Label>
                        <Input
                          id="badge-color"
                          type="color"
                          value={newBadge.color}
                          onChange={(e) => setNewBadge({...newBadge, color: e.target.value})}
                        />
                      </div>
                    </div>
                    
                    <div className="mt-4">
                      <Label htmlFor="badge-description">Açıklama</Label>
                      <Textarea
                        id="badge-description"
                        value={newBadge.description}
                        onChange={(e) => setNewBadge({...newBadge, description: e.target.value})}
                        placeholder="Bu rozeti nasıl kazanılır?"
                      />
                    </div>
                    
                    <Button className="mt-4">
                      <Plus className="mr-2 h-4 w-4" />
                      Rozet Oluştur
                    </Button>
                  </div>

                  {/* Existing Badges */}
                  <div className="space-y-4">
                    <h3 className="font-medium">Mevcut Rozetler</h3>
                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                      {mockUser.badges.map((badge) => (
                        <div key={badge.id} className="p-4 border border-gray-200 dark:border-gray-800 rounded-lg">
                          <div className="flex items-center justify-between mb-2">
                            <Badge style={{ backgroundColor: badge.color }} className="text-white">
                              {badge.name}
                            </Badge>
                            <div className="flex space-x-1">
                              <Button size="sm" variant="ghost">
                                <Edit className="h-4 w-4" />
                              </Button>
                              <Button size="sm" variant="ghost">
                                <Trash className="h-4 w-4" />
                              </Button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="categories" className="space-y-4 mt-6">
            <Card>
              <CardContent className="p-8 text-center">
                <p className="text-gray-500 dark:text-gray-400">
                  Kategori yönetimi burada olacak
                </p>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="settings" className="space-y-4 mt-6">
            <Card>
              <CardContent className="p-8 text-center">
                <p className="text-gray-500 dark:text-gray-400">
                  Site ayarları burada olacak
                </p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </MainLayout>
  )
}