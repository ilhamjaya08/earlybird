import type { Config } from '../config.js'

export const premiumTheme = (config: Config) => `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${config.name}</title>
  <link href="/output.css" rel="stylesheet">
  <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700&family=Inter:wght@400;500;600&display=swap" rel="stylesheet">
  <style>
    .serif { font-family: 'Playfair Display', serif; }
    body { font-family: 'Inter', sans-serif; }
    .luxury-gradient { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); }
  </style>
</head>
<body class="min-h-screen bg-gray-50">
  <div class="min-h-screen flex items-center justify-center p-4">
    <div class="w-full max-w-2xl">
      <div class="bg-white rounded-3xl shadow-2xl overflow-hidden">
        <!-- Header -->
        <div class="luxury-gradient px-8 py-12 text-center text-white">
          <div class="inline-flex items-center justify-center w-20 h-20 bg-white/20 rounded-full mb-6">
            <svg class="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"/>
            </svg>
          </div>
          <h1 class="text-4xl font-bold serif mb-4">${config.name}</h1>
          <p class="text-xl text-white/90 max-w-md mx-auto leading-relaxed">${config.description}</p>
        </div>
        
        <!-- Content -->
        <div class="px-8 py-12">
          <div class="grid md:grid-cols-2 gap-12 items-center">
            <!-- Left side - Benefits -->
            <div>
              <h3 class="text-2xl font-semibold text-gray-900 mb-6 serif">Exclusive Benefits</h3>
              <div class="space-y-4">
                <div class="flex items-start space-x-4">
                  <div class="flex-shrink-0 w-6 h-6 bg-purple-100 rounded-full flex items-center justify-center mt-1">
                    <svg class="w-4 h-4 text-purple-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
                    </svg>
                  </div>
                  <div>
                    <h4 class="font-semibold text-gray-900">Priority Access</h4>
                    <p class="text-gray-600 text-sm">Be the first to experience our premium features</p>
                  </div>
                </div>
                <div class="flex items-start space-x-4">
                  <div class="flex-shrink-0 w-6 h-6 bg-purple-100 rounded-full flex items-center justify-center mt-1">
                    <svg class="w-4 h-4 text-purple-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
                    </svg>
                  </div>
                  <div>
                    <h4 class="font-semibold text-gray-900">Exclusive Pricing</h4>
                    <p class="text-gray-600 text-sm">Lock in special early-bird pricing forever</p>
                  </div>
                </div>
                <div class="flex items-start space-x-4">
                  <div class="flex-shrink-0 w-6 h-6 bg-purple-100 rounded-full flex items-center justify-center mt-1">
                    <svg class="w-4 h-4 text-purple-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
                    </svg>
                  </div>
                  <div>
                    <h4 class="font-semibold text-gray-900">VIP Support</h4>
                    <p class="text-gray-600 text-sm">Direct line to our founding team</p>
                  </div>
                </div>
              </div>
            </div>
            
            <!-- Right side - Form -->
            <div>
              <form action="/subscribe" method="POST" class="space-y-6">
                ${config.form.fields.map(field => `
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">${field.label}</label>
                    <input 
                      type="${field.type}" 
                      name="${field.name}" 
                      placeholder="${field.placeholder}"
                      ${field.required ? 'required' : ''}
                      class="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
                    >
                  </div>
                `).join('')}
                
                <button type="submit" class="w-full luxury-gradient text-white font-semibold py-4 px-6 rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5">
                  Secure My Spot
                </button>
              </form>
              
              <div class="mt-6 text-center">
                <p class="text-sm text-gray-500">Limited to first 1,000 members</p>
                <div class="mt-2 bg-gray-200 rounded-full h-2">
                  <div class="bg-purple-600 h-2 rounded-full" style="width: 73%"></div>
                </div>
                <p class="text-xs text-gray-400 mt-1">730 spots remaining</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</body>
</html>
`
