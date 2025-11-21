export type UserRole = 'owner' | 'admin' | 'employee';

export interface User {
  $id: string;
  email: string;
  name: string;
  userId: string; // Auth user ID
  shop: string; // Relationship to shop document ID
  shopName: string; // Denormalized for display
  phone?: string;
  role: UserRole;
  employeeId?: string; // Link to employee record if role is 'employee'
  $createdAt?: string;
  $updatedAt?: string;
}

export interface RegisterData {
  email: string;
  password: string;
  name: string;
  shopName: string;
  phone?: string;
}

export interface LoginData {
  email: string;
  password: string;
}

export interface Session {
  $id: string;
  userId: string;
  expire: string;
}
