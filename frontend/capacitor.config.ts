import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.examify.app',
  appName: 'Examify',
  webDir: 'dist',
  server: {
    androidScheme: 'https',
    cleartext: true,
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 2000,
      backgroundColor: '#1E293B',
      showSpinner: true,
      spinnerColor: '#3B82F6',
    },
  },
};

export default config;
