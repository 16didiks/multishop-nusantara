"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import ProductCard from "@/components/ProductCard";
import ProductCardSkeleton from "@/components/ProductCardSkeleton";

type Product = {
  id: string;
  name: string | null;
};

type ProductImage = {
  id: string[];
  image: string;
};

async function getProducts(): Promise<Product[]> {
  const res = await fetch("https://www.giovankov.com/api/product.json", {
    cache: "no-store",
  });
  const data = await res.json();
  return data.data;
}

async function getProductImages(): Promise<ProductImage[]> {
  const res = await fetch("https://www.giovankov.com/api/image.json", {
    cache: "no-store",
  });
  const data = await res.json();
  return data.data;
}

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [images, setImages] = useState<ProductImage[]>([]);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    async function fetchData() {
      const prods = await getProducts();
      const imgs = await getProductImages();

      setProducts(prods);
      setImages(imgs);
      setLoading(false);
    }

    fetchData();
  }, []);

  return (
    <div className="py-24 px-6 md:px-20 bg-white min-h-screen">
      <div className="max-w-5xl mx-auto text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gray-800">
          Produk Kami
        </h1>
        <p className="text-gray-600 mt-2">
          Klik gambar untuk melihat pratinjau.
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-2 max-w-5xl mx-auto">
        {/* SKELETON */}
        {loading &&
          [...Array(6)].map((_, i) => <ProductCardSkeleton key={i} />)}

        {!loading &&
          products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              images={images}
              onSelect={(img) => setSelectedImage(img)}
            />
          ))}
      </div>

      {/* Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative w-11/12 md:w-1/2 h-96 md:h-[500px]">
            <Image
              src={selectedImage}
              alt="Preview"
              fill
              className="rounded-lg object-contain"
            />
            <button
              className="absolute top-3 right-3 text-white text-3xl font-bold"
              onClick={() => setSelectedImage(null)}
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
