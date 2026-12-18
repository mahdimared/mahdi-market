import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'iq.mahdi.market',
  appName: 'mahdi MARKET',
  webDir: 'www',
  bundledWebRuntime: false,
  server: { androidScheme: 'https' }
};

export default config;