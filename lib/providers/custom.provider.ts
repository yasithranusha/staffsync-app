import { IBackendProvider } from '@/types/backend.types';

export class CustomProvider implements IBackendProvider {
  name = 'custom';
  private endpoint: string;

  constructor(endpoint: string) {
    this.endpoint = endpoint;
  }

  private async request(path: string, method: string, body?: any) {
    const response = await fetch(`${this.endpoint}${path}`, {
      method,
      headers: {
        'Content-Type': 'application/json',
      },
      body: body ? JSON.stringify(body) : undefined,
    });

    if (!response.ok) {
      throw new Error(`API Error: ${response.statusText}`);
    }

    return await response.json();
  }

  // Auth Methods
  async createAccount(email: string, password: string, name: string) {
    return await this.request('/auth/register', 'POST', { email, password, name });
  }

  async createSession(email: string, password: string) {
    return await this.request('/auth/login', 'POST', { email, password });
  }

  async getCurrentSession() {
    return await this.request('/auth/me', 'GET');
  }

  async deleteSession() {
    await this.request('/auth/logout', 'POST');
  }

  // Database Methods
  async createDocument(databaseId: string, collectionId: string, documentId: string, data: any) {
    return await this.request(`/${collectionId}`, 'POST', { ...data, id: documentId });
  }

  async getDocument(databaseId: string, collectionId: string, documentId: string) {
    return await this.request(`/${collectionId}/${documentId}`, 'GET');
  }

  async listDocuments(databaseId: string, collectionId: string, queries?: string[]) {
    const queryString = queries ? `?${queries.join('&')}` : '';
    return await this.request(`/${collectionId}${queryString}`, 'GET');
  }

  async updateDocument(databaseId: string, collectionId: string, documentId: string, data: any) {
    return await this.request(`/${collectionId}/${documentId}`, 'PUT', data);
  }

  async deleteDocument(databaseId: string, collectionId: string, documentId: string) {
    await this.request(`/${collectionId}/${documentId}`, 'DELETE');
  }

  // Storage Methods (optional - implement if needed)
  async uploadFile(bucketId: string, fileId: string, file: any) {
    throw new Error('Not implemented');
  }

  getFilePreview(bucketId: string, fileId: string): string {
    return `${this.endpoint}/storage/${bucketId}/${fileId}`;
  }

  async deleteFile(bucketId: string, fileId: string) {
    throw new Error('Not implemented');
  }
}