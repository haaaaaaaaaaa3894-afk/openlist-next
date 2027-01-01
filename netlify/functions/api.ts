import backendApp from "../../src/backend/index"

export default async (req: Request, context: any) => {
  if (!process.env.DATABASE_URL && process.env.NETLIFY_DATABASE_URL) {
    process.env.DATABASE_URL = process.env.NETLIFY_DATABASE_URL
  }
  if (!process.env.DB_FORMAT) process.env.DB_FORMAT = "map"
  return backendApp.fetch(req, process.env as any, context)
}

export const config = {
  path: ["/api/*", "/dav/*", "/p/*"],
}
