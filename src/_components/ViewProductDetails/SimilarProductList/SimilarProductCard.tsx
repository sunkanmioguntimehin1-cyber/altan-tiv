// components/ProductGrid.tsx
"use client";

import Image from "next/image";
import { Heart } from "lucide-react";
import React from "react";
import { cn } from "@/utils/cn";
import { useRouter } from "next/navigation";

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

const SimilarProductCard = ({ product }: { product: Product }) => {
  const router = useRouter();
  const [isWishlisted, setIsWishlisted] = React.useState(false);

  const handleRouter = () => {
    router.push("/view-product");
  };

  return (
    <div
      className="relative bg-white rounded-lg border border-gray-100 cursor-pointer hover:shadow-md transition-shadow"
      onClick={handleRouter}
    >
      {/* Image Container */}
      <div className="relative aspect-square bg-gray-100 flex items-center justify-center p-3 sm:p-4">
        {/* Limited Deal Badge - Top Left */}
        {product.isLimitedDeal && (
          <div className="absolute top-2 left-2 z-10 bg-red-600 text-white text-[10px] font-semibold px-2 py-1 rounded">
            Limited time deal
          </div>
        )}

        {/* Wishlist Heart - Top Right */}
        <button
          className="absolute top-2 right-2 z-10"
          onClick={(e) => {
            e.stopPropagation();
            setIsWishlisted(!isWishlisted);
          }}
        >
          <Heart
            className={cn(
              "w-4 h-4",
              isWishlisted ? "fill-red-500 text-red-500" : "text-gray-400"
            )}
          />
        </button>

        {/* Product Image */}
        <Image
          src={product.image}
          alt={product.title}
          fill
          className="object-contain"
        />
      </div>

      {/* Content */}
      <div className="p-3 sm:p-4">
        {/* Title */}
        <p className="text-xs sm:text-sm text-gray-800 line-clamp-3 leading-tight mb-2">
          {product.title}
        </p>

        {/* Price Row */}
        <div className="flex items-center gap-1.5 mb-1">
          {product.discount && (
            <span className="text-red-600 text-xs font-bold">
              -{product.discount}%
            </span>
          )}
          <span className="text-sm sm:text-base font-bold text-gray-900">
            ${product.price.toFixed(2)}
          </span>
        </div>

        {/* Original Price */}
        {product.originalPrice && (
          <span className="text-xs text-gray-500 line-through mb-2 block">
            ${product.originalPrice.toFixed(2)}
          </span>
        )}

        {/* Delivery */}
        <p className="text-xs text-gray-600 mb-3">
          Delivery <span className="font-medium">{product.deliveryDate}</span>
        </p>

        {/* Add to Cart Button */}
        <button className="w-full py-1.5 sm:py-2 bg-[#FFD4C4] hover:bg-[#FFC4B0] text-gray-800 text-xs sm:text-sm font-medium rounded transition-colors">
          Add to cart
        </button>
      </div>
    </div>
  );
};

export default SimilarProductCard;
