import type { CapacitorConfig } from '@capacitor/cli'

const cloudUrl = process.env.CLOUDCLI_URL?.trim()

if (cloudUrl && !cloudUrl.startsWith('https://')) {
  throw new Error('CLOUDCLI_URL must use HTTPS.')
}

const config: CapacitorConfig = {
  appId: 'ai.cloudcli.android',
  appName: 'CloudCLI Android',
  webDir: 'dist',
  android: {
    allowMixedContent: false,
    captureInput: true,
    webContentsDebuggingEnabled: false,
  },
  ...(cloudUrl ? { server: { url: cloudUrl, cleartext: false } } : {}),
}

export default config
