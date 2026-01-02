import type { Config } from '../config.js'

export const gradientTheme = (config: Config) => `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${config.name}</title>
  <link href="/output.css" rel="stylesheet">
</head>
<body class="min-h-screen bg-gradient-to-br from-purple-600 via-pink-600 to-blue-600">
  <div class="min-h-screen flex items-center justify-center px-4">
    <div class="max-w-md w-full">
      <div class="bg-white/10 backdrop-blur-lg rounded-3xl p-8 shadow-2xl border border-white/20">
        <div class="text-center mb-8">
          <div class="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg class="w-10 h-10 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
            </svg>
          </div>
          <h1 class="text-3xl font-bold text-white mb-3">${config.name}</h1>
          <p class="text-white/80">${config.description}</p>
        </div>
        
        <form action="/subscribe" method="POST" class="space-y-4">
          ${config.form.fields.map(field => `
            <div>
              <input 
                type="${field.type}" 
                name="${field.name}" 
                placeholder="${field.placeholder}"
                ${field.required ? 'required' : ''}
                class="w-full px-4 py-3 bg-white/20 border border-white/30 rounded-xl text-white placeholder-white/60 focus:ring-2 focus:ring-white/50 focus:border-transparent backdrop-blur-sm"
              >
            </div>
          `).join('')}
          
          <button type="submit" class="w-full bg-white text-purple-600 font-semibold py-3 px-4 rounded-xl hover:bg-white/90 transition duration-200">
            Join Waitlist
          </button>
        </form>
      </div>
    </div>
  </div>
</body>
</html>
`
