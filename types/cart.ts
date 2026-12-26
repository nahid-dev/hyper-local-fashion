export interface CartItem {
  key: string;
  productId: string;
  slug: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  storeId: string;
  size: string;
  color: string;
  quantity: number;
  stock: number;
}
