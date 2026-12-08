import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.hexagon.zenith',
  appName: 'Hexagon Zenith',
  webDir: 'dist',
  server: {
    androidScheme: 'https'
  }
};

export default config;
