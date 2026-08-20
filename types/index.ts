export interface MenuCategory {
  id: string;
  name: string;
  description?: string | null;
  image?: string | null;
  sortOrder: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface MenuItem {
  id: string;
  categoryId: string;
  name: string;
  description?: string | null;
  price: number;
  image?: string | null;
  isAvailable: boolean;
  isSpicy: boolean;
  isVegetarian: boolean;
  calories?: number | null;
  sortOrder: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface CartItem {
  id: string;
  menuItemId: string;
  name: string;
  price: number;
  quantity: number;
  image?: string;
  notes?: string;
}

export interface Order {
  id: string;
  userId?: string;
  cartId?: string;
  addressId?: string;
  orderType: string;
  status: string;
  tableNo?: string;
  subtotal: number;
  taxAmount: number;
  deliveryFee: number;
  tipAmount: number;
  discount: number;
  total: number;
  specialNotes?: string;
  paymentMethod?: string;
  paymentStatus: string;
  createdAt: Date;
  updatedAt: Date;
  items: OrderItem[];
  address?: {
    id: string;
    label: string;
    street: string;
    city: string;
    state: string;
    zipCode: string;
  };
}

export interface OrderItem {
  id: string;
  orderId: string;
  menuItemId: string;
  name: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  notes?: string;
  createdAt: Date;
}

export interface Address {
  id: string;
  userId: string;
  label: string;
  street: string;
  city: string;
  state: string;
  zipCode: string;
  isDefault: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface UserProfile {
  id: string;
  userId: string;
  firstName?: string;
  lastName?: string;
  phone?: string;
  dateOfBirth?: string;
  bio?: string;
  createdAt: Date;
  updatedAt: Date;
}
