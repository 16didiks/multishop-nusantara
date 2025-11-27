"use client";

import Image from "next/image";

type Product = {
  id: string;
  name: string | null;
};

type ProductImage = {
  id: string[];
  image: string;
};

export default function ProductCard({
  product,
  images,
  onSelect,
}: {
  product: Product;
  images: ProductImage[];
  onSelect: (img: string) => void;
}) {
  let imageUrl = "/images/no-image.jpg";
  for (const img of images) {
    if (img.id.includes(product.id)) {
      imageUrl = img.image;
      break;
    }
  }

  return (
    <div
      key={product.id}
      className="bg-white rounded-2xl shadow-sm hover:shadow-lg transition-all p-6 border border-gray-200 hover:border-blue-300"
    >
      <div
        className="h-48 w-full relative mb-4 cursor-pointer"
        onClick={() => onSelect(imageUrl)}
      >
        <Image
          src={imageUrl}
          alt={product.name ?? "Product"}
          fill
          className="rounded-lg object-cover transition-transform duration-300 hover:scale-105"
        />
      </div>

      <p className="text-gray-500 text-sm mb-1">ID: {product.id}</p>

      <h3 className="text-xl font-semibold mb-2">
        {product.name ?? "Unnamed Product"}
      </h3>
    </div>
  );
}
