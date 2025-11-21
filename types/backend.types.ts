// Backend provider interface - any backend must implement this
export interface IBackendProvider {
  name: string;

  // Auth
  createAccount(email: string, password: string, name: string): Promise<any>;
  createSession(email: string, password: string): Promise<any>;
  getCurrentSession(): Promise<any>;
  deleteSession(): Promise<void>;

  // Database
  createDocument(
    databaseId: string,
    collectionId: string,
    documentId: string,
    data: any
  ): Promise<any>;
  getDocument(databaseId: string, collectionId: string, documentId: string): Promise<any>;
  listDocuments(databaseId: string, collectionId: string, queries?: string[]): Promise<any>;
  updateDocument(
    databaseId: string,
    collectionId: string,
    documentId: string,
    data: any
  ): Promise<any>;
  deleteDocument(databaseId: string, collectionId: string, documentId: string): Promise<void>;

  // Storage (optional)
  uploadFile?(bucketId: string, fileId: string, file: any): Promise<any>;
  getFilePreview?(bucketId: string, fileId: string): string;
  deleteFile?(bucketId: string, fileId: string): Promise<void>;
}

export type BackendType = 'appwrite' | 'custom';

export interface BackendConfig {
  provider: BackendType;
  endpoint: string;
  projectId?: string;
  identifier?: string;
  databaseId?: string;
  collections?: {
    users?: string;
    shops?: string;
  };
  bucketId?: string;
}
