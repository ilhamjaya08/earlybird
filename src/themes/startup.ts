import type { Config } from '../config.js'

export const startupTheme = (config: Config) => `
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
    .animate-float { animation: float 6s ease-in-out infinite; }
    @keyframes float { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-20px); } }
  </style>
</head>
<body class="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-100">
  <div class="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
    <!-- Background decorations -->
    <div class="absolute top-20 left-20 w-32 h-32 bg-emerald-200/30 rounded-full blur-xl animate-float"></div>
    <div class="absolute bottom-20 right-20 w-40 h-40 bg-teal-200/30 rounded-full blur-xl animate-float" style="animation-delay: -2s;"></div>
    <div class="absolute top-1/2 left-10 w-24 h-24 bg-cyan-200/30 rounded-full blur-xl animate-float" style="animation-delay: -4s;"></div>
    
    <div class="relative z-10 w-full max-w-lg">
      <div class="bg-white/90 backdrop-blur-sm border border-white/20 rounded-3xl shadow-2xl p-8">
        <div class="text-center mb-8">
          <div class="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-emerald-500 to-teal-600 rounded-2xl mb-6 shadow-lg">
            <svg class="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"/>
            </svg>
          </div>
          <h1 class="text-4xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent mb-4">${config.name}</h1>
          <p class="text-gray-600 text-lg leading-relaxed mb-6">${config.description}</p>
          
          <div class="flex items-center justify-center space-x-6 text-sm text-gray-500 mb-8">
            <div class="flex items-center space-x-2">
              <div class="w-2 h-2 bg-emerald-500 rounded-full"></div>
              <span>Free forever</span>
            </div>
            <div class="flex items-center space-x-2">
              <div class="w-2 h-2 bg-teal-500 rounded-full"></div>
              <span>No credit card</span>
            </div>
          </div>
        </div>
        
        <form action="/subscribe" method="POST" class="space-y-5">
          ${config.form.fields.map(field => `
            <div>
              <input 
                type="${field.type}" 
                name="${field.name}" 
                placeholder="${field.placeholder}"
                ${field.required ? 'required' : ''}
                class="w-full px-5 py-4 bg-gray-50 border-0 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all duration-200 placeholder-gray-400 text-gray-900"
              >
            </div>
          `).join('')}
          
          <button type="submit" class="w-full bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-semibold py-4 px-6 rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5">
            🚀 Join the Revolution
          </button>
        </form>
        
        <div class="mt-8 text-center">
          <p class="text-xs text-gray-500 mb-4">Join 50,000+ innovators already on board</p>
          <div class="flex justify-center space-x-2">
            <div class="w-8 h-8 bg-gray-200 rounded-full"></div>
            <div class="w-8 h-8 bg-gray-200 rounded-full -ml-2"></div>
            <div class="w-8 h-8 bg-gray-200 rounded-full -ml-2"></div>
            <div class="w-8 h-8 bg-emerald-500 rounded-full -ml-2 flex items-center justify-center text-white text-xs font-bold">+</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</body>
</html>
`
