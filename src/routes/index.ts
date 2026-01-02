import { Hono } from 'hono'
import { loadConfig } from '../config.js'
import { getTheme } from '../themes/index.js'

const app = new Hono()

app.get('/', (c) => {
  const config = loadConfig()
  const html = getTheme(config)
  return c.html(html)
})

app.post('/subscribe', async (c) => {
  const body = await c.req.parseBody()
  
  // Here you would typically save to database
  console.log('New subscription:', body)
  
  return c.html(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Thank You!</title>
      <link href="/output.css" rel="stylesheet">
    </head>
    <body class="min-h-screen bg-green-50 flex items-center justify-center">
      <div class="text-center">
        <div class="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg class="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
          </svg>
        </div>
        <h1 class="text-2xl font-bold text-gray-900 mb-2">Thank you!</h1>
        <p class="text-gray-600 mb-4">You've been added to our waitlist.</p>
        <a href="/" class="text-blue-500 hover:text-blue-600">← Back to home</a>
      </div>
    </body>
    </html>
  `)
})

export default app
