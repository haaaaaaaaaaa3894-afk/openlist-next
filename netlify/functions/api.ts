import backendApp from "../../src/backend/index"
import { getConnectionString } from "@netlify/database"

export default async (req: Request, context: any) => {
  if (!process.env.DATABASE_URL) {
    try {
      process.env.DATABASE_URL = getConnectionString()
    } catch {}
  }
  if (!process.env.DB_FORMAT) process.env.DB_FORMAT = "map"
  return backendApp.fetch(req, process.env as any, context)
}

export const config = {
  path: ["/api/*", "/dav/*", "/p/*"],
}
