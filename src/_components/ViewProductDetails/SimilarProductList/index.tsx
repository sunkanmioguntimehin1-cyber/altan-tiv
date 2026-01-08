// components/ProductGrid.tsx
"use client";

import { useRouter } from "next/navigation";
import SimilarProductCard from "./SimilarProductCard";
import productImg1 from "@/assets/images/productImg1.png";
import productImg2 from "@/assets/images/productImg2.png"
import productImg3 from "@/assets/images/productImg3.png";
import productImg4 from "@/assets/images/productImg4.png";
import productImg5 from "@/assets/images/productImg5.png";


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
    image: productImg2,
    deliveryDate: "Fri, Dec 28",
  },
  {
    id: "2",
    title:
      "MSI Katana 15 HX 15.6'' 165Hz QHD+ Gaming Laptop Intel Core i9-14900HX, NVIDIA GeForce RTX 5070, 32GB DDR5, 1TB NVMe",
    price: 448.67,
    originalPrice: 478.0,
    discount: 6,
    image: productImg3,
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
    image: productImg4,
    deliveryDate: "Fri, Dec 28",
  },
  {
    id: "4",
    title:
      "MSI Katana 15 HX 15.6'' 165Hz QHD+ Gaming Laptop Intel Core i9-14900HX, NVIDIA GeForce RTX 5070, 32GB DDR5, 1TB NVMe",
    price: 448.67,
    originalPrice: 478.0,
    discount: 6,
    image: productImg5,
    deliveryDate: "Fri, Dec 28",
  },
  {
    id: "5",
    title:
      "MSI Katana 15 HX 15.6'' 165Hz QHD+ Gaming Laptop Intel Core i9-14900HX, NVIDIA GeForce RTX 5070, 32GB DDR5, 1TB NVMe",
    price: 448.67,
    originalPrice: 478.0,
    discount: 6,
    image: productImg1,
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

const SimilarProductList = () => {
  return (
    <section className="py-4 sm:py-6 px-2 sm:px-4 bg-white">
      <div className="max-w-[1400px] mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-4 sm:mb-6">
          <h2 className="text-lg sm:text-2xl font-semibold text-gray-900">
            You may also like
          </h2>
          
        </div>

        {/* Grid - Responsive: 2 cols mobile, 3 cols tablet, 4 cols desktop */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
          {products.map((product) => (
            <SimilarProductCard key={product.id} product={product} />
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

export default SimilarProductList;
