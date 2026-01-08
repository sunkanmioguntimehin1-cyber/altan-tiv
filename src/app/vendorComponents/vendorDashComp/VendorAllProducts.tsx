// components/ProductGrid.tsx
"use client";

import Image from "next/image";
import { Heart } from "lucide-react";
import React from "react";
import { cn } from "@/utils/cn";
import { useRouter } from "next/navigation";
import VendorProductCard from "./VendorProductCard";

interface Product {
  id: string;
  title: string;
  price: number;
  originalPrice?: number;
  discount?: number;
  image: string;
  isLimitedDeal?: boolean;
  deliveryDate: string;
}

const products: Product[] = [
  {
    id: "1",
    title:
      "MSI Katana 15 HX 15.6'' 165Hz QHD+ Gaming Laptop Intel Core i9-14900HX, NVIDIA GeForce RTX 5070, 32GB DDR5, 1TB NVMe",
    price: 448.67,
    originalPrice: 478.0,
    discount: 6,
    image:
      "https://m.media-amazon.com/images/I/61zWFTCfWeL._AC_UF1000,1000_QL80_.jpg",
    deliveryDate: "Fri, Dec 28",
  },
  {
    id: "2",
    title:
      "MSI Katana 15 HX 15.6'' 165Hz QHD+ Gaming Laptop Intel Core i9-14900HX, NVIDIA GeForce RTX 5070, 32GB DDR5, 1TB NVMe",
    price: 448.67,
    originalPrice: 478.0,
    discount: 6,
    image:
      "https://cdn-dynmedia-1.microsoft.com/is/image/microsoftcorp/13-laptop-platinum-right-render-fy25:VP4-1260x795?fmt=png-alpha",
    deliveryDate: "Fri, Dec 28",
  },
  {
    id: "3",
    title:
      "MSI Katana 15 HX 15.6'' 165Hz QHD+ Gaming Laptop Intel Core i9-14900HX, NVIDIA GeForce RTX 5070, 32GB DDR5, 1TB NVMe",
    price: 448.67,
    originalPrice: 478.0,
    discount: 6,
    isLimitedDeal: true,
    image:
      "https://m.media-amazon.com/images/I/61zWFTCfWeL._AC_UF1000,1000_QL80_.jpg",
    deliveryDate: "Fri, Dec 28",
  },
  {
    id: "4",
    title:
      "MSI Katana 15 HX 15.6'' 165Hz QHD+ Gaming Laptop Intel Core i9-14900HX, NVIDIA GeForce RTX 5070, 32GB DDR5, 1TB NVMe",
    price: 448.67,
    originalPrice: 478.0,
    discount: 6,
    image:
      "https://cdn-dynmedia-1.microsoft.com/is/image/microsoftcorp/13-laptop-platinum-right-render-fy25:VP4-1260x795?fmt=png-alpha",
    deliveryDate: "Fri, Dec 28",
  },
  {
    id: "5",
    title:
      "MSI Katana 15 HX 15.6'' 165Hz QHD+ Gaming Laptop Intel Core i9-14900HX, NVIDIA GeForce RTX 5070, 32GB DDR5, 1TB NVMe",
    price: 448.67,
    originalPrice: 478.0,
    discount: 6,
    image:
      "https://m.media-amazon.com/images/I/61zWFTCfWeL._AC_UF1000,1000_QL80_.jpg",
    deliveryDate: "Fri, Dec 28",
  },
  {
    id: "6",
    title:
      "MSI Katana 15 HX 15.6'' 165Hz QHD+ Gaming Laptop Intel Core i9-14900HX, NVIDIA GeForce RTX 5070, 32GB DDR5, 1TB NVMe",
    price: 448.67,
    originalPrice: 478.0,
    discount: 6,
    isLimitedDeal: true,
    image:
      "https://cdn-dynmedia-1.microsoft.com/is/image/microsoftcorp/13-laptop-platinum-right-render-fy25:VP4-1260x795?fmt=png-alpha",
    deliveryDate: "Fri, Dec 28",
  },
];

const VendorAllProducts = () => {
  return (
    <section className="py-4 sm:py-6 px-2 sm:px-4 bg-gray-50">
      <div className="max-w-[1400px] mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-4 sm:mb-6">
          <h2 className="text-lg sm:text-2xl font-semibold text-gray-900">
            All products
          </h2>
          <div className="flex items-center gap-2 sm:gap-3">
            <button className="flex items-center gap-1 sm:gap-2 border border-gray-300 rounded px-2 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm hover:bg-gray-50">
              <span className="hidden sm:inline">Sort by</span>
              <span className="sm:hidden">Sort</span>
              <span className="text-xs">⇅</span>
            </button>
            <button className="flex items-center gap-1 sm:gap-2 border border-pink-500 text-pink-600 rounded px-2 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm hover:bg-pink-50">
              <span>Filter</span>
              <span className="text-xs">☰</span>
            </button>
          </div>
        </div>

        {/* Grid - Responsive: 2 cols mobile, 3 cols tablet, 4 cols desktop */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
          {products.map((product) => (
            <VendorProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-8 sm:mt-10">
          <button className="border border-gray-300 rounded px-12 sm:px-16 py-2 sm:py-2.5 text-xs font-medium hover:bg-gray-50 transition tracking-wider">
            VIEW ALL
          </button>
        </div>
      </div>
    </section>
  );
};

export default VendorAllProducts;
