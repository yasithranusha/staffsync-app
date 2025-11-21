export interface Shop {
  $id: string;
  name: string;
  ownerId: string;
  address?: string;
  phone?: string;
  email?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface CreateShopData {
  name: string;
  address?: string;
  phone?: string;
  email?: string;
}
