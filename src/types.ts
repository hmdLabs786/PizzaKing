export interface Pizza {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  available: boolean;
  createdAt: any;
}

export interface OrderItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  size: 'Small' | 'Medium' | 'Large';
  extras: string[];
  image: string;
}

export interface Order {
  id: string;
  customerName: string;
  phone: string;
  address: string;
  items: OrderItem[];
  total: number;
  status: 'pending' | 'confirmed' | 'delivering' | 'delivered' | 'cancelled';
  createdAt: any;
}

export interface CartItem extends OrderItem {}
