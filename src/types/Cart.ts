export interface CartItem {
  id: string;
  productId: string;
  name: string;
  image: string;
  price: number;
  quantity: number;
  variations?: {
    [key: string]: string;
  };
}

export interface Cart {
  items: CartItem[];
  total: number;
}

export interface ShippingAddress {
  street: string;
  number: string;
  neighborhood: string;
  city: string;
  complement?: string;
}