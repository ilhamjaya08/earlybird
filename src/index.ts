import { serve } from '@hono/node-server'
import { serveStatic } from '@hono/node-server/serve-static'
import { Hono } from 'hono'
import routes from './routes/index.js'

const app = new Hono()

// Serve static files
app.use('/output.css', serveStatic({ path: './public/output.css' }))
app.use('/favicon.ico', serveStatic({ path: './public/favicon.ico' }))

// Routes
app.route('/', routes)

serve({
  fetch: app.fetch,
  port: 9876
}, (info) => {
  console.log(`🚀 Earlybird server running on http://localhost:${info.port}`)
})
