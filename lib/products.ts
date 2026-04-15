export type Product = {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating?: {
    rate: number;
    count: number;
  };
};

export const fetchProducts = async () => {
  const res = await fetch("https://fakestoreapi.com/products");

  if (!res.ok) throw new Error("Failed");

  return res.json(); 
};