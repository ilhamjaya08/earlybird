import { readFileSync } from 'fs'
import { load } from 'js-yaml'

export interface Config {
  name: string
  description: string
  theme: string
  form: {
    fields: Array<{
      name: string
      type: string
      label: string
      placeholder: string
      required: boolean
    }>
  }
  features: {
    captcha: boolean
    social_links: {
      twitter?: string
      github?: string
      website?: string
    }
  }
  branding: {
    logo?: string
    favicon?: string
    primary_color: string
    accent_color: string
  }
}

export function loadConfig(): Config {
  const configFile = readFileSync('./config.yaml', 'utf8')
  return load(configFile) as Config
}
