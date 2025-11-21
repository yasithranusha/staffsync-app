import { IBackendProvider } from '@/types/backend.types';
import { backendConfig, BACKEND_PROVIDER } from '@/config/backend.config';
import { AppwriteProvider } from './providers/appwrite.provider';
import { CustomProvider } from './providers/custom.provider';

let backendInstance: IBackendProvider | null = null;

export function getBackendProvider(): IBackendProvider {
  if (backendInstance) {
    return backendInstance;
  }

  switch (BACKEND_PROVIDER) {
    case 'appwrite':
      backendInstance = new AppwriteProvider(
        backendConfig.endpoint,
        backendConfig.projectId!,
        backendConfig.identifier!
      );
      break;

    case 'custom':
      backendInstance = new CustomProvider(backendConfig.endpoint);
      break;

    default:
      throw new Error(`Unknown backend provider: ${BACKEND_PROVIDER}`);
  }

  return backendInstance;
}

// Export backend instance
export const backend = getBackendProvider();
export { backendConfig };
