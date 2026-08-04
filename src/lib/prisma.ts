import { PrismaClient } from '@prisma/client'

// Use the built-in native driver of prisma-client-js to avoid compiling better-sqlite3 on Hostinger
const globalForPrisma = global as unknown as { prisma: PrismaClient }

export const prisma =
  globalForPrisma.prisma ||
  new PrismaClient()

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma
