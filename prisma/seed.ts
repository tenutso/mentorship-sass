import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Starting seed...')

  // 1️⃣ Seed Primary Categories
  const primaryCategories = [
    { name: 'Leadership', sort: 1 },
    { name: 'Marketing', sort: 2 },
    { name: 'Technology', sort: 3 },
    { name: 'Sales', sort: 4 },
  ]

  await prisma.primaryCategory.createMany({
    data: primaryCategories,
    skipDuplicates: true,
  })

  const leadership = await prisma.primaryCategory.findUnique({ where: { name: 'Leadership' } })
  const marketing = await prisma.primaryCategory.findUnique({ where: { name: 'Marketing' } })
  const technology = await prisma.primaryCategory.findUnique({ where: { name: 'Technology' } })

  // 2️⃣ Seed Secondary Categories
  const secondaryCategories = [
    { name: 'Finance', sort: 1 },
    { name: 'Operations', sort: 2 },
    { name: 'HR', sort: 3 },
    { name: 'Design', sort: 4 },
  ]

  await prisma.secondaryCategory.createMany({
    data: secondaryCategories,
    skipDuplicates: true,
  })

  const finance = await prisma.secondaryCategory.findUnique({ where: { name: 'Finance' } })
  const design = await prisma.secondaryCategory.findUnique({ where: { name: 'Design' } })

  // 3️⃣ Seed Mentors
  const mentorAlice = await prisma.user.create({
    data: {
      email: 'alice.mentor@example.com',
      firstName: 'Alice',
      lastName: 'Mentor',
      company: 'Future Leaders Inc',
      role: 'MENTOR',
      mentor: {
        create: {
          primaryCategoryId: leadership!.id,
          secondaryCategoryId: marketing!.id,
          availabilities: {
            create: [
              {
                startUtc: new Date('2025-10-01T14:00:00Z'),
                endUtc: new Date('2025-10-01T15:00:00Z'),
              },
              {
                startUtc: new Date('2025-10-02T16:00:00Z'),
                endUtc: new Date('2025-10-02T17:00:00Z'),
              },
            ],
          },
        },
      },
    },
  })

  const mentorBob = await prisma.user.create({
    data: {
      email: 'bob.mentor@example.com',
      firstName: 'Bob',
      lastName: 'Mentor',
      company: 'Tech Savvy Ltd',
      role: 'MENTOR',
      mentor: {
        create: {
          primaryCategoryId: technology!.id,
          secondaryCategoryId: design!.id,
          availabilities: {
            create: [
              {
                startUtc: new Date('2025-10-03T13:00:00Z'),
                endUtc: new Date('2025-10-03T14:00:00Z'),
              },
              {
                startUtc: new Date('2025-10-04T09:00:00Z'),
                endUtc: new Date('2025-10-04T10:00:00Z'),
              },
            ],
          },
        },
      },
    },
  })

  console.log('✅ Mentors seeded')

  // 4️⃣ Seed Mentees
  await prisma.user.create({
    data: {
      email: 'charlie.mentee@example.com',
      firstName: 'Charlie',
      lastName: 'Mentee',
      company: 'Aspiring Leaders',
      role: 'MENTEE',
      mentee: { create: {} },
    },
  })

  await prisma.user.create({
    data: {
      email: 'diana.mentee@example.com',
      firstName: 'Diana',
      lastName: 'Mentee',
      company: 'NextGen Innovators',
      role: 'MENTEE',
      mentee: { create: {} },
    },
  })

  console.log('✅ Mentees seeded')

  console.log('🌱 Seeding finished!')
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })
