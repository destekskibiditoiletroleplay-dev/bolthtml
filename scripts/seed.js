const { PrismaClient } = require('@prisma/client')
const { DEFAULT_CATEGORIES } = require('../lib/constants')

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Seeding database...')

  // Create default categories
  for (const category of DEFAULT_CATEGORIES) {
    const createdCategory = await prisma.category.upsert({
      where: { slug: category.slug },
      update: {},
      create: {
        name: category.name,
        slug: category.slug,
        description: category.description,
        icon: category.icon,
        color: category.color,
        order: DEFAULT_CATEGORIES.indexOf(category),
      }
    })

    // Create subcategories if any
    if (category.children) {
      for (const child of category.children) {
        await prisma.category.upsert({
          where: { slug: child.slug },
          update: {},
          create: {
            name: child.name,
            slug: child.slug,
            icon: child.icon,
            color: category.color,
            parentId: createdCategory.id,
            order: category.children.indexOf(child),
          }
        })
      }
    }
  }

  // Create default badges
  const defaultBadges = [
    {
      name: 'İlk Gönderi',
      description: 'İlk gönderini paylaştın',
      icon: 'MessageCircle',
      color: '#10b981'
    },
    {
      name: 'Teori Ustası',
      description: '10+ teori paylaştın',
      icon: 'Brain',
      color: '#8b5cf6'
    },
    {
      name: 'Fan Art Sanatçısı',
      description: '5+ fan art paylaştın',
      icon: 'Palette',
      color: '#ec4899'
    },
    {
      name: 'Topluluk Lideri',
      description: '100+ beğeni aldın',
      icon: 'Crown',
      color: '#f59e0b'
    },
    {
      name: 'Veteran',
      description: '1 yıldır üye',
      icon: 'Shield',
      color: '#6366f1'
    }
  ]

  for (const badge of defaultBadges) {
    await prisma.badge.upsert({
      where: { name: badge.name },
      update: {},
      create: badge
    })
  }

  // Create demo users
  const demoUsers = [
    {
      email: 'theory@otakuhub.com',
      username: 'theory_master',
      displayName: 'Teori Ustası',
      bio: 'Anime ve manga teorileri geliştirmeyi seven bir otaku. Attack on Titan ve Death Note uzmanı.',
      xp: 2850,
      level: 12,
      title: 'Titan Uzmanı'
    },
    {
      email: 'art@otakuhub.com',
      username: 'art_ninja',
      displayName: 'Sanat Ninjası', 
      bio: 'Digital art ve traditional drawing ile fan art yapıyorum.',
      xp: 1200,
      level: 8,
      title: 'Sanat Ustası'
    },
    {
      email: 'manga@otakuhub.com',
      username: 'manga_reader',
      displayName: 'Manga Okuru',
      bio: 'Haftalık 20+ manga takip eden obsesif okur.',
      xp: 1800,
      level: 9,
      title: 'Manga Koleksiyoncusu'
    }
  ]

  for (const userData of demoUsers) {
    await prisma.user.upsert({
      where: { email: userData.email },
      update: {},
      create: userData
    })
  }

  // Create demo threads
  const users = await prisma.user.findMany()
  const categories = await prisma.category.findMany()

  const demoThreads = [
    {
      title: 'Attack on Titan Final Season hakkında teorim',
      content: `# Eren'in Gerçek Planı\n\nSon bölümde gördüğümüz sahneler, Eren'in aslında **çok daha büyük bir plan** peşinde olduğunu gösteriyor.\n\n## Ana Teori\n\nBence Eren sadece Paradis'i korumaya çalışmıyor, aynı zamanda:\n\n1. Titanların gücünü tamamen yok etmeyi planlıyor\n2. Eldialılar ve diğer ırklar arasında gerçek barışı sağlamaya çalışıyor\n3. [spoiler]Zaman döngüsünü kırmaya çalışıyor[/spoiler]\n\n> "Özgürlük... işte bu yüzden savaşıyorum" - Eren Yeager`,
      authorEmail: 'theory@otakuhub.com',
      categorySlug: 'theories',
      tags: ['attack-on-titan', 'teori', 'final-season'],
      isPinned: true,
      isFeatured: true
    },
    {
      title: 'Demon Slayer çizimim nasıl olmuş?',
      content: 'Uzun zamandır çizim yapıyorum ve Tanjiro\'nun bu pozunu çok beğenmiştim. Dijital ortamda çizmeye yeni başladım, geri bildirimlerinizi bekliyorum!',
      authorEmail: 'art@otakuhub.com',
      categorySlug: 'fan-art',
      tags: ['demon-slayer', 'cizim', 'dijital-art'],
      isPinned: false,
      isFeatured: false
    },
    {
      title: 'One Piece 1100. bölüm tartışması',
      content: 'Bu bölümde yaşananlar gerçekten inanılmazdı! Luffy\'nin yeni tekniği ve Zoro\'nun o sahne... Spoiler vermeden tartışalım.',
      authorEmail: 'manga@otakuhub.com',
      categorySlug: 'manga',
      tags: ['one-piece', 'tartisma', 'manga'],
      isPinned: false,
      isFeatured: false
    }
  ]

  for (const threadData of demoThreads) {
    const author = users.find(u => u.email === threadData.authorEmail)
    const category = categories.find(c => c.slug === threadData.categorySlug)
    
    if (author && category) {
      const slug = threadData.title
        .toLowerCase()
        .replace(/[^a-z0-9\s-]/g, '')
        .replace(/\s+/g, '-')
        .substring(0, 100)

      const thread = await prisma.thread.upsert({
        where: { slug },
        update: {},
        create: {
          title: threadData.title,
          slug,
          content: threadData.content,
          authorId: author.id,
          categoryId: category.id,
          isPinned: threadData.isPinned,
          isFeatured: threadData.isFeatured,
          views: Math.floor(Math.random() * 2000) + 100,
        }
      })

      // Create tags
      for (const tagName of threadData.tags) {
        const tag = await prisma.tag.upsert({
          where: { name: tagName },
          update: {},
          create: { name: tagName }
        })

        await prisma.threadTag.upsert({
          where: {
            threadId_tagId: {
              threadId: thread.id,
              tagId: tag.id
            }
          },
          update: {},
          create: {
            threadId: thread.id,
            tagId: tag.id
          }
        })
      }
    }
  }

  console.log('✅ Database seeded successfully!')
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })