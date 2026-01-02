import type { Config } from '../config.js'

export const minimalTheme = (config: Config) => `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${config.name}</title>
  <link href="/output.css" rel="stylesheet">
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&display=swap" rel="stylesheet">
  <style>
    body { font-family: 'Inter', sans-serif; }
  </style>
</head>
<body class="min-h-screen bg-white">
  <div class="min-h-screen flex items-center justify-center p-4">
    <div class="w-full max-w-sm">
      <div class="text-center mb-12">
        <div class="w-1 h-12 bg-gray-900 mx-auto mb-8"></div>
        <h1 class="text-4xl font-light text-gray-900 mb-6 tracking-tight">${config.name}</h1>
        <p class="text-gray-500 text-sm leading-relaxed">${config.description}</p>
      </div>
      
      <form action="/subscribe" method="POST" class="space-y-8">
        ${config.form.fields.map(field => `
          <div class="relative">
            <input 
              type="${field.type}" 
              name="${field.name}" 
              placeholder="${field.placeholder}"
              ${field.required ? 'required' : ''}
              class="w-full px-0 py-4 border-0 border-b border-gray-200 focus:border-gray-900 focus:ring-0 bg-transparent placeholder-gray-400 text-gray-900 transition-colors duration-300"
            >
          </div>
        `).join('')}
        
        <button type="submit" class="w-full bg-gray-900 hover:bg-gray-800 text-white font-medium py-4 px-6 transition-colors duration-300 mt-12">
          Join
        </button>
      </form>
      
      <div class="mt-12 text-center">
        <p class="text-xs text-gray-400 tracking-wide">EARLY ACCESS</p>
      </div>
    </div>
  </div>
</body>
</html>
`
