// Local product mock to replace Stripe
export interface Price {
  id: string;
  unit_amount: number | null;
  currency: string;
}

export interface Product {
  id: string;
  name: string;
  description: string | null;
  images: string[];
  default_price: string | Price | null;
}

export const mockProducts: Product[] = [
  {
    id: "prod_1",
    name: "Classic T-Shirt",
    description: "A comfortable, everyday essential made from 100% organic cotton.",
    images: ["https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3"],
    default_price: {
      id: "price_1",
      unit_amount: 2500, // 25.00
      currency: "usd"
    }
  },
  {
    id: "prod_2",
    name: "Denim Jacket",
    description: "Classic blue denim jacket with a modern tailored fit.",
    images: ["https://images.unsplash.com/photo-1576871337622-98d48d1cf531?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3"],
    default_price: {
      id: "price_2",
      unit_amount: 8500, // 85.00
      currency: "usd"
    }
  },
  {
    id: "prod_3",
    name: "Running Sneakers",
    description: "Lightweight running shoes with optimal cushioning.",
    images: ["https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3"],
    default_price: {
      id: "price_3",
      unit_amount: 12000, // 120.00
      currency: "usd"
    }
  },
  {
    id: "prod_4",
    name: "Leather Backpack",
    description: "Durable full-grain leather backpack for daily commute or travel.",
    images: ["https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3"],
    default_price: {
      id: "price_4",
      unit_amount: 15000, // 150.00
      currency: "usd"
    }
  },
  {
    id: "prod_5",
    name: "Sunglasses",
    description: "Polarized classic sunglasses offering 100% UV protection.",
    images: ["https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3"],
    default_price: {
      id: "price_5",
      unit_amount: 4500, // 45.00
      currency: "usd"
    }
  }
];

export async function getProducts(options?: { limit?: number }) {
  let data = [...mockProducts];
  if (options?.limit) {
    data = data.slice(0, options.limit);
  }
  return { data };
}

export async function getProduct(id: string) {
  const product = mockProducts.find(p => p.id === id);
  if (!product) throw new Error("Product not found");
  return product;
}
