import prisma from '~~/lib/prisma'

export default defineEventHandler(async (event) => {
  const id = getRouterParam(event, 'id')!
  if (event.node.req.method === 'DELETE') {
    return prisma.category.delete({ where: { id } })
  }
})
