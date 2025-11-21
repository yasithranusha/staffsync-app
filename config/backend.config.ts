import { BackendConfig } from '@/types/backend.types';

// Change to switch backends
export const BACKEND_PROVIDER: 'appwrite' | 'custom' = 'appwrite';

function validateEnvVar(varName: string, varValue: string | undefined): string {
  if (!varValue) {
    throw new Error(`Missing environment variable: ${varName}`);
  }
  return varValue;
}

function createBackendConfig(): BackendConfig {
  const endpoint = validateEnvVar(
    'EXPO_PUBLIC_APPWRITE_ENDPOINT',
    process.env.EXPO_PUBLIC_APPWRITE_ENDPOINT
  );

  if (BACKEND_PROVIDER === 'appwrite') {
    return {
      provider: 'appwrite',
      endpoint,
      projectId: validateEnvVar(
        'EXPO_PUBLIC_APPWRITE_PROJECT_ID',
        process.env.EXPO_PUBLIC_APPWRITE_PROJECT_ID
      ),
      databaseId: validateEnvVar(
        'EXPO_PUBLIC_APPWRITE_DATABASE_ID',
        process.env.EXPO_PUBLIC_APPWRITE_DATABASE_ID
      ),
      identifier: validateEnvVar(
        'EXPO_PUBLIC_APPWRITE_IDENTIFIER',
        process.env.EXPO_PUBLIC_APPWRITE_IDENTIFIER
      ),
      collections: {
        users: process.env.EXPO_PUBLIC_APPWRITE_USERS_COLLECTION_ID,
        shops: process.env.EXPO_PUBLIC_APPWRITE_SHOPS_COLLECTION_ID,
      },
      bucketId: validateEnvVar(
        'EXPO_PUBLIC_APPWRITE_BUCKET_ID',
        process.env.EXPO_PUBLIC_APPWRITE_BUCKET_ID
      ),
    };
  } else {
    return {
      provider: 'custom',
      endpoint,
    };
  }
}

export const backendConfig = createBackendConfig();
