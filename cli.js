#!/usr/bin/env node

import { readFileSync, writeFileSync, existsSync, readdirSync } from 'fs'
import { resolve, join } from 'path'
import { load, dump } from 'js-yaml'

const themes = ['modern', 'minimal', 'gradient', 'dark', 'saas', 'startup', 'tech', 'premium']

const themeDescriptions = {
  modern: 'Clean SaaS design with glass effects and gradients',
  minimal: 'Ultra-clean typography-focused design',
  gradient: 'Vibrant gradient background with glass morphism',
  dark: 'Dark theme with neon accents and modern styling',
  saas: 'Professional split-layout with hero section',
  startup: 'Playful design with animations and floating elements',
  tech: 'Developer-focused with terminal aesthetics',
  premium: 'Luxury design with benefits showcase'
}

function showHelp() {
  console.log(`
🐦 Earlybird CLI v2.0

USAGE:
  earlybird <command> [options]

COMMANDS:
  theme <name>        Switch to a theme
  demo <name>         Copy demo config for theme
  list                List all available themes
  preview <name>      Show theme preview info
  config              Show current configuration
  init                Initialize new earlybird project
  help                Show this help

THEMES:
  ${themes.map(theme => `${theme.padEnd(12)} ${themeDescriptions[theme]}`).join('\n  ')}

EXAMPLES:
  earlybird theme saas
  earlybird demo startup
  earlybird list
  earlybird preview tech
`)
}

function listThemes() {
  console.log('\n🎨 Available Themes:\n')
  themes.forEach(theme => {
    const current = getCurrentTheme() === theme ? ' (current)' : ''
    console.log(`  ${theme.padEnd(12)} ${themeDescriptions[theme]}${current}`)
  })
  console.log('')
}

function getCurrentTheme() {
  const configPath = resolve('./config.yaml')
  if (!existsSync(configPath)) return null
  
  try {
    const config = load(readFileSync(configPath, 'utf8'))
    return config.theme || 'modern'
  } catch {
    return null
  }
}

function showConfig() {
  const configPath = resolve('./config.yaml')
  if (!existsSync(configPath)) {
    console.error('❌ config.yaml not found. Run "earlybird init" to create one.')
    process.exit(1)
  }
  
  try {
    const config = load(readFileSync(configPath, 'utf8'))
    console.log('\n📋 Current Configuration:\n')
    console.log(`Name: ${config.name}`)
    console.log(`Theme: ${config.theme}`)
    console.log(`Description: ${config.description}`)
    console.log(`Form fields: ${config.form?.fields?.length || 0}`)
    console.log(`Social links: ${Object.values(config.features?.social_links || {}).filter(Boolean).length}`)
    console.log('')
  } catch (error) {
    console.error('❌ Error reading config:', error.message)
    process.exit(1)
  }
}

function previewTheme(themeName) {
  if (!themes.includes(themeName)) {
    console.error(`❌ Invalid theme. Available: ${themes.join(', ')}`)
    process.exit(1)
  }
  
  console.log(`\n🎨 ${themeName.toUpperCase()} Theme Preview:\n`)
  console.log(`Description: ${themeDescriptions[themeName]}`)
  
  const features = {
    modern: ['Glass morphism effects', 'Inter font', 'Gradient backgrounds', 'Social links'],
    minimal: ['Ultra-clean typography', 'Borderless inputs', 'Minimal spacing', 'Monochrome palette'],
    gradient: ['Vibrant gradients', 'Glass cards', 'Star icon', 'Animated elements'],
    dark: ['Dark background', 'Neon accents', 'Grid pattern', 'Terminal aesthetics'],
    saas: ['Split layout', 'Hero section', 'Professional design', 'Feature highlights'],
    startup: ['Floating animations', 'Playful design', 'Colorful gradients', 'User avatars'],
    tech: ['Terminal styling', 'Monospace fonts', 'Code aesthetics', 'System status'],
    premium: ['Luxury design', 'Benefits showcase', 'Progress indicators', 'Serif typography']
  }
  
  console.log('Features:')
  features[themeName].forEach(feature => console.log(`  • ${feature}`))
  console.log('')
}

function switchTheme(themeName) {
  if (!themes.includes(themeName)) {
    console.error(`❌ Invalid theme. Available: ${themes.join(', ')}`)
    process.exit(1)
  }

  const configPath = resolve('./config.yaml')
  if (!existsSync(configPath)) {
    console.error('❌ config.yaml not found. Run "earlybird init" to create one.')
    process.exit(1)
  }

  try {
    const config = load(readFileSync(configPath, 'utf8'))
    config.theme = themeName
    writeFileSync(configPath, dump(config))
    console.log(`✅ Switched to ${themeName} theme`)
  } catch (error) {
    console.error('❌ Error updating config:', error.message)
    process.exit(1)
  }
}

function copyDemoConfig(themeName) {
  if (!themes.includes(themeName)) {
    console.error(`❌ Invalid theme. Available: ${themes.join(', ')}`)
    process.exit(1)
  }

  const demoPath = resolve(`./config-${themeName}.yaml`)
  const configPath = resolve('./config.yaml')

  if (!existsSync(demoPath)) {
    console.error(`❌ Demo config for ${themeName} theme not found`)
    process.exit(1)
  }

  const demoConfig = readFileSync(demoPath, 'utf8')
  writeFileSync(configPath, demoConfig)
  console.log(`✅ Copied ${themeName} demo config to config.yaml`)
}

function initProject() {
  const configPath = resolve('./config.yaml')
  
  if (existsSync(configPath)) {
    console.log('⚠️  config.yaml already exists. Use "earlybird demo <theme>" to replace it.')
    return
  }
  
  const defaultConfig = {
    name: "My Waitlist",
    description: "Join our exclusive waitlist and be the first to know when we launch!",
    theme: "modern",
    form: {
      fields: [
        {
          name: "email",
          type: "email", 
          label: "Email Address",
          placeholder: "Enter your email",
          required: true
        },
        {
          name: "name",
          type: "text",
          label: "Full Name", 
          placeholder: "Enter your name",
          required: false
        }
      ]
    },
    features: {
      captcha: false,
      social_links: {
        twitter: "",
        github: "",
        website: ""
      }
    },
    branding: {
      logo: "",
      favicon: "",
      primary_color: "#3b82f6",
      accent_color: "#1d4ed8"
    }
  }
  
  writeFileSync(configPath, dump(defaultConfig))
  console.log('✅ Initialized new earlybird project with config.yaml')
  console.log('💡 Run "earlybird list" to see available themes')
}

const [,, command, arg] = process.argv

switch (command) {
  case 'theme':
    if (!arg) {
      console.error('❌ Please specify a theme name')
      console.log('💡 Run "earlybird list" to see available themes')
      process.exit(1)
    }
    switchTheme(arg)
    break
  
  case 'demo':
    if (!arg) {
      console.error('❌ Please specify a theme name')
      console.log('💡 Run "earlybird list" to see available themes')
      process.exit(1)
    }
    copyDemoConfig(arg)
    break
  
  case 'list':
    listThemes()
    break
    
  case 'preview':
    if (!arg) {
      console.error('❌ Please specify a theme name')
      process.exit(1)
    }
    previewTheme(arg)
    break
    
  case 'config':
    showConfig()
    break
    
  case 'init':
    initProject()
    break
  
  case 'help':
  default:
    showHelp()
    break
}
