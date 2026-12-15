import { Hono } from "hono"
import { compress } from "hono/compress"
import { serveStatic } from "@hono/bun"
import apiRoutes from "./api/index.js"

const app = new Hono()

app.use(compress())

app.route("/", apiRoutes)
app.use("/*", serveStatic({ root: "./public" }))

export default {
   port: Number(process.env.PORT) || 3000,
   fetch: app.fetch,
}
