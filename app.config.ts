import { ConfigContext, ExpoConfig } from 'expo/config';
import { version } from './package.json';

const EAS_PROJECT_ID = 'd22f2ee8-58bd-4d1b-8171-2d7e000bf140';
const PROJECT_SLUG = 'staffsync';
const OWNER = 'yasithranusha';

const APP_NAME = 'Staff Sync';
const BUNDLE_IDENTIFIER = 'com.cashviro.staffsync';
const PACKAGE_NAME = 'com.cashviro.staffsync';
const SCHEME = 'staffsync';

export default ({ config }: ConfigContext) => {
  console.log('⚙️ Building app for environment:', process.env.APP_ENV);
  const { name, bundleIdentifier, packageName, scheme, iconConfig, splashConfig } =
    getDynamicAppConfig(
      (process.env.APP_ENV as 'development' | 'preview' | 'production') || 'development'
    );
  return {
    ...config,
    name,
    version,
    slug: PROJECT_SLUG,
    owner: OWNER,
    scheme,
    orientation: 'portrait',
    userInterfaceStyle: 'automatic',
    newArchEnabled: true,
    splash: splashConfig,
    assetBundlePatterns: ['**/*'],
    ios: {
      ...config.ios,
      bundleIdentifier,
      supportsTablet: true,
      icon: iconConfig.ios,
    },
    android: {
      ...config.android,
      package: packageName,
      edgeToEdgeEnabled: true,
      adaptiveIcon: iconConfig.android,
    },
    updates: {
      url: `https://u.expo.dev/${EAS_PROJECT_ID}`,
    },
    runtimeVersion: {
      policy: 'appVersion',
    },
    web: {
      ...config.web,
      bundler: 'metro',
      output: 'static',
      favicon: './assets/icons/favicon.png',
    },
    plugins: ['expo-router'],
    experiments: {
      typedRoutes: true,
    },
    extra: {
      router: {},
      eas: {
        projectId: EAS_PROJECT_ID,
      },
      appEnv: process.env.APP_ENV || 'development',
    },
  } as ExpoConfig;
};

// Dynamically configure the app based on the environment.
// Update these placeholders with your actual values.
export const getDynamicAppConfig = (environment: 'development' | 'preview' | 'production') => {
  if (environment === 'production') {
    return {
      name: APP_NAME,
      bundleIdentifier: BUNDLE_IDENTIFIER,
      packageName: PACKAGE_NAME,
      scheme: SCHEME,
      iconConfig: {
        ios: {
          dark: './assets/icons/prod/ios-dark.png',
          light: './assets/icons/prod/ios-light.png',
          tinted: './assets/icons/prod/ios-tinted.png',
        },
        android: {
          foregroundImage: './assets/icons/prod/adaptive-icon.png',
          backgroundColor: '#ffffff',
        },
      },
      splashConfig: {
        image: './assets/icons/prod/splash-icon-dark.png',
        resizeMode: 'contain' as const,
        backgroundColor: '#ffffff',
        dark: {
          image: './assets/icons/prod/splash-icon-light.png',
          backgroundColor: '#000000',
        },
      },
    };
  }

  if (environment === 'preview') {
    return {
      name: `${APP_NAME} Preview`,
      bundleIdentifier: `${BUNDLE_IDENTIFIER}.preview`,
      packageName: `${PACKAGE_NAME}.preview`,
      scheme: `${SCHEME}-prev`,
      iconConfig: {
        ios: {
          dark: './assets/icons/prev/ios-dark-pre.png',
          light: './assets/icons/prev/ios-light-pre.png',
          tinted: './assets/icons/prev/ios-tinted-pre.png',
        },
        android: {
          foregroundImage: './assets/icons/prev/adaptive-icon-pre.png',
          backgroundColor: '#ffffff',
        },
      },
      splashConfig: {
        image: './assets/icons/prev/splash-icon-dark-pre.png',
        resizeMode: 'contain' as const,
        backgroundColor: '#ffffff',
        dark: {
          image: './assets/icons/prev/splash-icon-light-pre.png',
          backgroundColor: '#000000',
        },
      },
    };
  }

  return {
    name: `${APP_NAME} Development`,
    bundleIdentifier: `${BUNDLE_IDENTIFIER}.dev`,
    packageName: `${PACKAGE_NAME}.dev`,
    scheme: `${SCHEME}-dev`,
    iconConfig: {
      ios: {
        dark: './assets/icons/dev/ios-dark-dev.png',
        light: './assets/icons/dev/ios-light-dev.png',
        tinted: './assets/icons/dev/ios-tinted-dev.png',
      },
      android: {
        foregroundImage: './assets/icons/dev/adaptive-icon-dev.png',
        backgroundColor: '#ffffff',
      },
    },
    splashConfig: {
      image: './assets/icons/dev/splash-icon-dark-dev.png',
      resizeMode: 'contain' as const,
      backgroundColor: '#ffffff',
      dark: {
        image: './assets/icons/dev/splash-icon-light-dev.png',
        backgroundColor: '#000000',
      },
    },
  };
};
