import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Seeding database...')

  // Create a test user
  const hashedPassword = await bcrypt.hash('password123', 12)
  
  const user = await prisma.user.upsert({
    where: { email: 'test@example.com' },
    update: {},
    create: {
      email: 'test@example.com',
      password: hashedPassword,
      name: 'Test User',
      avatar: '/placeholder-user.jpg',
      location: 'San Francisco, CA',
      interests: 'Gardening,Photography,Cooking'
    }
  })

  console.log('✅ Created user:', user.email)

  // Create sample posts
  const posts = [
    {
      content: "Just harvested my first tomatoes of the season! 🍅 Nothing beats the taste of homegrown vegetables.",
      hobby: "Gardening",
      image: "/placeholder-zeof7.png",
      userId: user.id
    },
    {
      content: "Tried making sourdough bread for the first time. The process is so therapeutic!",
      hobby: "Cooking",
      image: "/sourdough-masterclass.png",
      userId: user.id
    },
    {
      content: "Golden hour at the local park. Sometimes the best shots are right in your neighborhood.",
      hobby: "Photography",
      image: "/golden-hour-park-photography.jpg",
      userId: user.id
    }
  ]

  for (const postData of posts) {
    const post = await prisma.post.create({
      data: postData
    })
    console.log('✅ Created post:', post.id)
  }

  console.log('🎉 Database seeded successfully!')
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
