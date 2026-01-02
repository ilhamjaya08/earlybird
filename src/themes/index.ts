import type { Config } from '../config.js'
import { modernTheme } from './modern.js'
import { minimalTheme } from './minimal.js'
import { gradientTheme } from './gradient.js'
import { darkTheme } from './dark.js'
import { saasTheme } from './saas.js'
import { startupTheme } from './startup.js'
import { techTheme } from './tech.js'
import { premiumTheme } from './premium.js'

export function getTheme(config: Config): string {
  switch (config.theme) {
    case 'minimal':
      return minimalTheme(config)
    case 'gradient':
      return gradientTheme(config)
    case 'dark':
      return darkTheme(config)
    case 'saas':
      return saasTheme(config)
    case 'startup':
      return startupTheme(config)
    case 'tech':
      return techTheme(config)
    case 'premium':
      return premiumTheme(config)
    case 'modern':
    default:
      return modernTheme(config)
  }
}
