// import { PrismaClient } from "@prisma/client";

// // previne múltiplas instâncias no hot-reload (ts-node-dev)
// const globalForPrisma = global as unknown as { prisma: PrismaClient };

// export const prisma =
//   globalForPrisma.prisma ||
//   new PrismaClient({
//     log: ["query", "error", "warn"],
//   });

// if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;

import { PrismaClient } from "@prisma/client";

export const prisma = new PrismaClient();
