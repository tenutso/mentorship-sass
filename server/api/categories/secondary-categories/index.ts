import prisma from '~~/lib/prisma'

export default defineEventHandler(async (event) => {
  const method = event.node.req.method
  if (method === 'GET') {
    return prisma.secondaryCategory.findMany({ orderBy: { sort: 'asc' } })
  }
  if (method === 'POST') {
    const body = await readBody(event)
    return prisma.secondaryCategory.create({
      data: {
        name: body.name,
        sort: body.sort || 0
      }
    })
  }
})