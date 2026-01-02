import type { Config } from '../config.js'

export const techTheme = (config: Config) => `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${config.name}</title>
  <link href="/output.css" rel="stylesheet">
  <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
  <style>
    body { font-family: 'Inter', sans-serif; }
    .mono { font-family: 'JetBrains Mono', monospace; }
    .glow { box-shadow: 0 0 20px rgba(59, 130, 246, 0.3); }
  </style>
</head>
<body class="min-h-screen bg-gray-900 text-white">
  <div class="min-h-screen flex items-center justify-center p-4 relative">
    <!-- Grid background -->
    <div class="absolute inset-0 bg-gray-900" style="background-image: radial-gradient(circle at 1px 1px, rgba(59, 130, 246, 0.1) 1px, transparent 0); background-size: 20px 20px;"></div>
    
    <div class="relative z-10 w-full max-w-md">
      <div class="bg-gray-800/90 backdrop-blur-sm border border-gray-700 rounded-2xl shadow-2xl p-8 glow">
        <div class="text-center mb-8">
          <div class="inline-flex items-center justify-center w-16 h-16 bg-blue-600 rounded-xl mb-6 shadow-lg">
            <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"/>
            </svg>
          </div>
          <h1 class="text-3xl font-bold text-white mb-3">${config.name}</h1>
          <p class="text-gray-300 leading-relaxed">${config.description}</p>
          
          <div class="mt-6 p-3 bg-gray-900/50 rounded-lg border border-gray-700">
            <code class="mono text-sm text-green-400">
              > status: <span class="text-blue-400">accepting_early_access</span><br>
              > queue_position: <span class="text-yellow-400">calculating...</span>
            </code>
          </div>
        </div>
        
        <form action="/subscribe" method="POST" class="space-y-5">
          ${config.form.fields.map(field => `
            <div>
              <label class="block text-sm font-medium text-gray-300 mb-2 mono">${field.label.toLowerCase().replace(' ', '_')}:</label>
              <input 
                type="${field.type}" 
                name="${field.name}" 
                placeholder="${field.placeholder}"
                ${field.required ? 'required' : ''}
                class="w-full px-4 py-3 bg-gray-900/50 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-white placeholder-gray-400"
              >
            </div>
          `).join('')}
          
          <button type="submit" class="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-4 rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl mono">
            ./join_waitlist.sh
          </button>
        </form>
        
        <div class="mt-8 p-4 bg-gray-900/30 rounded-lg border border-gray-700">
          <div class="flex items-center space-x-2 text-sm text-gray-400 mb-2">
            <div class="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span class="mono">system_status: online</span>
          </div>
          <div class="flex items-center space-x-2 text-sm text-gray-400">
            <div class="w-2 h-2 bg-blue-500 rounded-full"></div>
            <span class="mono">users_registered: ${Math.floor(Math.random() * 10000) + 5000}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</body>
</html>
`
