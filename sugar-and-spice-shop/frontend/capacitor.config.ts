import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "com.sugarandspiceshop.app",
  appName: "Sugar & Spice Shop",
  webDir: "dist",
  server: {
    androidScheme: "https",
  },
  android: {
    buildOptions: {
      // Signing is supplied at build time via env vars / gradle.properties,
      // never committed. See backend/README "Android build & signing".
      keystorePath: undefined,
      keystoreAlias: undefined,
    },
  },
};

export default config;
