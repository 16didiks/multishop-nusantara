/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useState, useEffect } from "react";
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

export default function HomePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [images, setImages] = useState<ProductImage[]>([]);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [loaded, setLoaded] = useState(false); // untuk fade-in

  useEffect(() => {
    async function fetchData() {
      const prods = await getProducts();
      const imgs = await getProductImages();
      setProducts(prods);
      setImages(imgs);
      setLoading(false);

      // fade-in section setelah mount
      setTimeout(() => setLoaded(true), 100);
    }

    fetchData();
  }, []);

  const firstThree = products.slice(0, 3);

  return (
    <main>
      {/* Hero */}
      <section
        className={`bg-blue-500 text-white py-20 px-6 md:px-20 transition-all duration-1000 ease-out
        ${loaded ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-10"}`}
      >
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Selamat Datang di Multishop Nusantara
          </h1>
          <p className="text-lg md:text-xl">
            Platform belanja modern dengan berbagai kategori produk untuk
            kebutuhan Anda.
          </p>
        </div>
      </section>

      {/* Tentang Perusahaan */}
      <section
        className={`py-20 px-6 md:px-20 bg-white transition-all duration-1000 ease-out
        ${loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
      >
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6 text-gray-800">
            Tentang Perusahaan
          </h2>
          <p className="text-gray-700 text-lg md:text-xl">
            Kami hadir sebagai perusahaan retail berbasis teknologi dengan
            berbagai pilihan produk mulai dari elektronik, perabot rumah,
            otomotif, hingga kebutuhan sehari-hari.
          </p>
        </div>
      </section>

      {/* Produk */}
      <section
        className={`py-20 px-6 md:px-20 bg-gray-100 transition-all duration-1000 ease-out
        ${loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
      >
        <div className="max-w-5xl mx-auto text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-800">Produk Kami</h2>
          <p className="text-gray-600 mt-2">
            Berikut beberapa produk unggulan kami
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3 max-w-5xl mx-auto">
          {loading
            ? [...Array(3)].map((_, i) => <ProductCardSkeleton key={i} />)
            : firstThree.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  images={images}
                  onSelect={(img) => setSelectedImage(img)}
                />
              ))}
        </div>
      </section>

      {/* Modal preview */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative w-11/12 md:w-1/2 h-96 md:h-[500px]">
            <img
              src={selectedImage}
              alt="Preview"
              className="rounded-lg object-contain w-full h-full"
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
    </main>
  );
}
