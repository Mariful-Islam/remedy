import "server-only";
import { PrismaClient } from "@prisma/client";

const databaseUrl =
  process.env.DATABASE_URL?.trim() ||
  process.env.DATABASE_URL_POOLED?.trim() ||
  process.env.DATABASE_URL_POSTGRES_URL?.trim() ||
  process.env.DATABASE_URL_PRISMA_DATABASE_URL?.trim();

const singleton = globalThis as unknown as { prisma?: PrismaClient };
export const prisma = singleton.prisma ?? new PrismaClient({ datasourceUrl: databaseUrl });
if (process.env.NODE_ENV !== "production") singleton.prisma = prisma;
