/**
 * @file capacitor.config.ts
 * @description Configuración de Capacitor para aplicaciones móviles iOS/Android.
 * Define metadatos, permisos y plugins nativos.
 */

import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.narr.os',
  appName: 'NARR OS',
  webDir: 'out',
  server: {
    androidScheme: 'https',
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 0,
    },
    LocalNotifications: {
      smallIcon: 'ic_stat_icon_config_sample',
      iconColor: '#0ea5e9',
    },
  },
};

export default config;
