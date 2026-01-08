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

const VendorProductCard = ({ product }: { product: Product }) => {
  const router = useRouter();
  const [isWishlisted, setIsWishlisted] = React.useState(false);

  const handleRouter = () => {
    router.push("/view-product");
  };

  return (
    <div
      className="relative bg-[#F6F6F6] rounded-lg border border-gray-100 cursor-pointer hover:shadow-sm transition-shadow"
      onClick={handleRouter}
    >
      {/* Image Container - NO PADDING, FLUSH TO TOP */}
      <div className="relative aspect-square bg-[#EEEEEE]">
        {/* Limited Deal Badge - Top Left, Flush */}
        {product.isLimitedDeal && (
          <div className="absolute top-1 left-1 z-10 bg-red-600 text-white text-[9px] font-semibold px-1 py-0.5 rounded">
            Limited time deal
          </div>
        )}

        {/* Wishlist Heart - Top Right, Flush */}
        <button
          className="absolute top-1 right-1 z-10"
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

        {/* Product Image - Full Width, No Padding */}
        <Image
          src={product.image}
          alt={product.title}
          fill
          className="object-contain p-0"
        />
      </div>

      {/* Content - Tight Spacing */}
      <div className="p-2 sm:p-2.5">
        {/* Title - Tiny Font, Multi-Line Truncate */}
        <p className="text-[10px] sm:text-[11px] text-gray-800 line-clamp-3 leading-tight mb-1.5">
          {product.title}
        </p>

        {/* Price Row - Discount + Price on Same Line */}
        <div className="flex items-center gap-1 mb-1">
          {product.discount && (
            <span className="text-red-600 text-[10px] sm:text-[11px] font-bold">
              -{product.discount}%
            </span>
          )}
          <span className="text-[12px] sm:text-sm font-bold text-gray-900">
            ${product.price.toFixed(2)}
          </span>
        </div>

        {/* Original Price - Smaller, Gray, Line-Through */}
        {product.originalPrice && (
          <span className="text-[9px] sm:text-[10px] text-gray-500 line-through block mb-1">
            ${product.originalPrice.toFixed(2)}
          </span>
        )}

        {/* Delivery Date - Very Small, Gray */}
        <p className="text-[9px] sm:text-[10px] text-gray-600 mb-2">
          Delivery <span className="font-medium">{product.deliveryDate}</span>
        </p>

        {/* Add to Cart Button - Coral, Rounded, Full Width */}
        <button className="w-full py-1 sm:py-1.5 bg-[#FFD4C4] hover:bg-[#FFC4B0] text-gray-800 text-[10px] sm:text-xs font-medium rounded transition-colors">
          Add to cart
        </button>
      </div>
    </div>
  );
};

export default VendorProductCard;
