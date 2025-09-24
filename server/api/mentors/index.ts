import prisma from '~~/lib/prisma'

export default defineEventHandler(async (event) => {
  const method = event.node.req.method

  if (method === 'GET') {
    return prisma.user.findMany({
      where: { role: 'MENTOR' },
      include: {
        mentor: {
          include: {
            primaryCategory: true,
            secondaryCategory: true
          }
        }
      }
    })
  }

  if (method === 'POST') {
    const body = await readBody(event)
    return prisma.user.create({
      data: {
        email: body.email,
        firstName: body.firstName,
        lastName: body.lastName,
        company: body.company,
        memberId: body.memberId,
        role: 'MENTOR',
        mentor: {
          create: {
            primaryCategoryId: body.primaryCategoryId,
            secondaryCategoryId: body.secondaryCategoryId || null
          }
        }
      }
    })
  }
})
