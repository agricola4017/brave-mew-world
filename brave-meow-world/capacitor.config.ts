import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.felinocracy.bravemewworld',
  appName: 'Brave Mew World: Felinocracy',
  webDir: 'dist',
  server: {
    androidScheme: 'https',
  },
};

export default config;
