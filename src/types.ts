export type Category = 'feminino' | 'masculino';

export type Product = {
  id: string;
  category: Category;
  title: string;
  price: number;
  description: string;
  image: string;
};

export type CartItem = Product & {
  quantity: number;
};

export type Order = {
  id: string;
  createdAt: string;
  items: CartItem[];
  total: number;
};
