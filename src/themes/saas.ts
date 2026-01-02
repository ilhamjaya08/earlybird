import type { Config } from '../config.js'

export const saasTheme = (config: Config) => `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${config.name}</title>
  <link href="/output.css" rel="stylesheet">
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
  <style>
    body { font-family: 'Inter', sans-serif; }
  </style>
</head>
<body class="min-h-screen bg-white">
  <div class="min-h-screen flex">
    <!-- Left side - Hero -->
    <div class="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 relative overflow-hidden">
      <div class="absolute inset-0 bg-black/20"></div>
      <div class="relative z-10 flex flex-col justify-center px-12 text-white">
        <div class="mb-8">
          <div class="inline-flex items-center justify-center w-12 h-12 bg-white/20 rounded-xl mb-6">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/>
            </svg>
          </div>
          <h2 class="text-4xl font-bold mb-4">Join the future of productivity</h2>
          <p class="text-xl text-white/90 leading-relaxed">Be among the first to experience the next generation of tools that will transform how you work.</p>
        </div>
        <div class="space-y-4">
          <div class="flex items-center space-x-3">
            <div class="w-2 h-2 bg-white rounded-full"></div>
            <span class="text-white/90">Early access to premium features</span>
          </div>
          <div class="flex items-center space-x-3">
            <div class="w-2 h-2 bg-white rounded-full"></div>
            <span class="text-white/90">Priority customer support</span>
          </div>
          <div class="flex items-center space-x-3">
            <div class="w-2 h-2 bg-white rounded-full"></div>
            <span class="text-white/90">Exclusive community access</span>
          </div>
        </div>
      </div>
    </div>
    
    <!-- Right side - Form -->
    <div class="flex-1 flex items-center justify-center p-8">
      <div class="w-full max-w-md">
        <div class="text-center mb-8 lg:text-left">
          <h1 class="text-3xl font-bold text-gray-900 mb-3">${config.name}</h1>
          <p class="text-gray-600 text-lg">${config.description}</p>
        </div>
        
        <form action="/subscribe" method="POST" class="space-y-6">
          ${config.form.fields.map(field => `
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">${field.label}</label>
              <input 
                type="${field.type}" 
                name="${field.name}" 
                placeholder="${field.placeholder}"
                ${field.required ? 'required' : ''}
                class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200"
              >
            </div>
          `).join('')}
          
          <button type="submit" class="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-4 rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl">
            Get Early Access
          </button>
        </form>
        
        <div class="mt-8 text-center">
          <p class="text-sm text-gray-500 mb-4">Trusted by 10,000+ professionals</p>
          <div class="flex justify-center items-center space-x-4 text-gray-400">
            <span class="text-xs">🔒 Your data is secure</span>
            <span class="text-xs">📧 No spam, ever</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</body>
</html>
`
