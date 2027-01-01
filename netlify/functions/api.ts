import { getConnectionString } from "@netlify/database"

if (!process.env.DATABASE_URL) {
  try {
    process.env.DATABASE_URL = getConnectionString()
  } catch (e) {
    console.error("getConnectionString failed", e)
  }
}
if (!process.env.DB_FORMAT) process.env.DB_FORMAT = "map"
console.log("DATABASE_URL present:", !!process.env.DATABASE_URL)

const backendApp = (await import("../../src/backend/index")).default

export default async (req: Request, context: any) => {
  return backendApp.fetch(req, process.env as any, context)
}

export const config = {
  path: ["/api/*", "/dav/*", "/p/*"],
}
