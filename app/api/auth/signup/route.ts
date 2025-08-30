import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import bcrypt from 'bcryptjs'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { email, password, username } = body

    if (!email || !password || !username) {
      return NextResponse.json(
        { error: 'Tüm alanlar zorunludur' },
        { status: 400 }
      )
    }

    // Check if user already exists
    const existingUser = await prisma.user.findFirst({
      where: {
        OR: [
          { email },
          { username }
        ]
      }
    })

    if (existingUser) {
      return NextResponse.json(
        { error: 'Bu e-posta veya kullanıcı adı zaten kullanılıyor' },
        { status: 400 }
      )
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 12)

    // Create user
    const user = await prisma.user.create({
      data: {
        email,
        username: username.toLowerCase(),
        displayName: username,
        // TODO: Add password field to schema and store hashedPassword
      }
    })

    // TODO: Award "First Registration" badge
    // TODO: Send welcome email

    return NextResponse.json({
      success: true,
      message: 'Hesap başarıyla oluşturuldu'
    })
  } catch (error) {
    console.error('Signup error:', error)
    return NextResponse.json(
      { error: 'Hesap oluşturulurken hata oluştu' },
      { status: 500 }
    )
  }
}