
"use client";
import { useQuery } from "@tanstack/react-query";
import ProductListingPage from "@/components/ProductListingPage";
import { fetchProducts } from "@/lib/products";


export default function Home() {
  const {
    data: products = [],
    isLoading,
  } = useQuery({
    queryKey: ["products"],
    queryFn: fetchProducts,
  });



  return <ProductListingPage isLoading={isLoading} products={products} />;
}