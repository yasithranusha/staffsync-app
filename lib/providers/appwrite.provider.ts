import { Client, Account, Databases, Storage, ID, Query } from 'react-native-appwrite';
import { IBackendProvider } from '@/types/backend.types';

export class AppwriteProvider implements IBackendProvider {
  name = 'appwrite';
  private client: Client;
  private account: Account;
  private databases: Databases;
  private storage: Storage;

  constructor(endpoint: string, projectId: string, platform: string) {
    this.client = new Client();
    this.client.setEndpoint(endpoint).setProject(projectId).setPlatform(platform);

    this.account = new Account(this.client);
    this.databases = new Databases(this.client);
    this.storage = new Storage(this.client);
  }

  // Auth Methods
  async createAccount(email: string, password: string, name: string) {
    return await this.account.create(ID.unique(), email, password, name);
  }

  async createSession(email: string, password: string) {
    return await this.account.createEmailPasswordSession(email, password);
  }

  async getCurrentSession() {
    return await this.account.get();
  }

  async deleteSession() {
    try {
      await this.account.deleteSession('current');
    } catch (error: any) {
      if (error.code === 401 || error.type === 'user_unauthorized') {
        return;
      }
      throw error;
    }
  }

  // Database Methods
  async createDocument(databaseId: string, collectionId: string, documentId: string, data: any) {
    return await this.databases.createDocument(databaseId, collectionId, documentId, data);
  }

  async getDocument(databaseId: string, collectionId: string, documentId: string) {
    return await this.databases.getDocument(databaseId, collectionId, documentId);
  }

  async listDocuments(databaseId: string, collectionId: string, queries?: string[]) {
    const appwriteQueries =
      queries?.map((q) => {
        const [key, value] = q.split('=');
        return Query.equal(key, value);
      }) || [];

    return await this.databases.listDocuments(databaseId, collectionId, appwriteQueries);
  }

  async updateDocument(databaseId: string, collectionId: string, documentId: string, data: any) {
    return await this.databases.updateDocument(databaseId, collectionId, documentId, data);
  }

  async deleteDocument(databaseId: string, collectionId: string, documentId: string) {
    await this.databases.deleteDocument(databaseId, collectionId, documentId);
  }

  // Storage Methods
  async uploadFile(bucketId: string, fileId: string, file: any) {
    return await this.storage.createFile(bucketId, fileId, file);
  }

  getFilePreview(bucketId: string, fileId: string): string {
    return this.storage.getFilePreview(bucketId, fileId).toString();
  }

  async deleteFile(bucketId: string, fileId: string) {
    await this.storage.deleteFile(bucketId, fileId);
  }

  // Helper to generate unique IDs
  generateId(): string {
    return ID.unique();
  }
}
