// // components/CategoryGrid.tsx
// "use client";

// import Image from "next/image";
// import Link from "next/link";
// import { ChevronRight } from "lucide-react";

// // Types
// interface CategoryCard {
//   title: string;
//   items: { name: string; image: any }[];
//   linkText: string;
//   linkHref: string;
// }

// // Sample data – replace with your real images
// import img1 from "@/assets/images/img1.png";
// import img2 from "@/assets/images/img1.png";
// import img3 from "@/assets/images/img1.png";
// import img4 from "@/assets/images/img1.png";
// import img5 from "@/assets/images/img1.png";
// import img6 from "@/assets/images/img1.png";
// import img7 from "@/assets/images/img8.png";
// import img8 from "@/assets/images/img8.png";

// const categories: CategoryCard[] = [
//   {
//     title: "Pick up where you left off",
//     items: [
//       { name: "Marshall Kilburn II Bluetooth Speaker", image: img1 },
//       { name: "Marshall Acton III Bluetooth Speaker", image: img1 },
//       { name: "Marshall Kilburn II Bluetooth", image: img1 },
//       { name: "Marshall Kilburn II Bluetooth", image: img1 },
//     ],
//     linkText: "See more",
//     linkHref: "#",
//   },
//   {
//     title: "Shop for your home essentials",
//     items: [
//       { name: "Cleaning Tools", image: img2 },
//       { name: "Home Storage", image: img2 },
//       { name: "Home Decor", image: img2 },
//       { name: "Bedding", image: img2 },
//     ],
//     linkText: "See more",
//     linkHref: "#",
//   },
//   {
//     title: "Get your game on",
//     items: [{ name: "Gaming PC & Accessories", image: img3 }],
//     linkText: "Shop gaming",
//     linkHref: "#",
//   },
//   {
//     title: "Shop deals in fashion",
//     items: [
//       { name: "Jeans under $50", image: img4 },
//       { name: "Tops under $25", image: img4 },
//       { name: "Dresses under $30", image: img4 },
//       { name: "Shoes under $50", image: img4 },
//     ],
//     linkText: "See all deals",
//     linkHref: "#",
//   },
//   {
//     title: "Top categories in Kitchen appliances",
//     items: [
//       { name: "Cooker", image: img5 },
//       { name: "Pots and plates", image: img5 },
//       { name: "Kettles", image: img5 },
//     ],
//     linkText: "Explore all products in Kitchen",
//     linkHref: "#",
//   },
//   {
//     title: "Refresh your space",
//     items: [
//       { name: "Dinning", image: img6 },
//       { name: "Home", image: img6 },
//       { name: "Kitchen", image: img6 },
//       { name: "Health and Beauty", image: img6 },
//     ],
//     linkText: "See more",
//     linkHref: "#",
//   },
//   {
//     title: "Save on gifts for dad",
//     items: [{ name: "Gifts for him", image: img7 }],
//     linkText: "See all deals",
//     linkHref: "#",
//   },
//   {
//     title: "Toys under $25",
//     items: [{ name: "Shop now", image: img8 }],
//     linkText: "Shop now",
//     linkHref: "#",
//   },
// ];

// const CategoryGrid = () => {
//   return (
//     <section className="py-8 px-4 bg-gray-50">
//       <div className="max-w-[1400px] mx-auto">
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
//           {categories.map((category, index) => (
//             <div
//               key={index}
//               className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300 overflow-hidden"
//             >
//               {/* Header */}
//               <div className="px-6 pt-5 pb-3 border-b border-transparent">
//                 <h3 className="text-lg font-bold text-gray-900">
//                   {category.title}
//                 </h3>
//               </div>

//               {/* Images Grid */}
//               <div className="px-6 pb-4">
//                 <div
//                   className={`
//                     grid gap-3
//                     ${category.items.length === 1 ? "grid-cols-1" : ""}
//                     ${category.items.length === 2 ? "grid-cols-2" : ""}
//                     ${category.items.length === 3 ? "grid-cols-3" : ""}
//                     ${category.items.length >= 4 ? "grid-cols-2" : ""}
//                   `}
//                 >
//                   {category.items.map((item, i) => (
//                     <div
//                       key={i}
//                       className={`
//                         relative aspect-square overflow-hidden rounded-lg
//                         ${
//                           category.items.length >= 4 && i >= 2
//                             ? "col-span-1"
//                             : "col-span-1"
//                         }
//                       `}
//                     >
//                       <Image
//                         src={item.image}
//                         alt={item.name}
//                         fill
//                         className="object-cover hover:scale-105 transition-transform duration-300"
//                       />
//                       {category.items.length >= 4 && i < 4 && (
//                         <div className="absolute inset-0 bg-black/10" />
//                       )}
//                       {category.items.length >= 4 && i < 4 && (
//                         <p className="absolute bottom-2 left-2 right-2 text-white text-xs font-medium drop-shadow-lg">
//                           {item.name}
//                         </p>
//                       )}
//                     </div>
//                   ))}
//                 </div>
//               </div>

//               {/* Footer Link */}
//               <div className="px-6 pb-5">
//                 <Link
//                   href={category.linkHref}
//                   className="text-sm font-medium text-blue-600 hover:text-blue-800 flex items-center gap-1 group"
//                 >
//                   {category.linkText}
//                   <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
//                 </Link>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default CategoryGrid;


// components/CategoryGrid.tsx
"use client";

import Image from "next/image";
import Link from "next/link";

// Types
interface CategoryCard {
  title: string;
  items: { name: string; image: any }[];
  linkText: string;
  linkHref: string;
  layout: "grid-4" | "single-large" | "grid-3-with-2-small";
}

// Sample data – replace with your real images
import img1 from "@/assets/images/img1.png";
import img2 from "@/assets/images/img2.png";
import img3 from "@/assets/images/img3.png";
import img4 from "@/assets/images/img8.png";
import img5 from "@/assets/images/img4.png";
import img6 from "@/assets/images/img5.png";
import img7 from "@/assets/images/img6.png";
import img8 from "@/assets/images/img7.png";

const categories: CategoryCard[] = [
  {
    title: "Pick up where you left off",
    items: [
      { name: "Marshall Kilburn II Bluetooth Speaker", image: img1 },
      { name: "Marshall Acton III Bluetooth Speaker", image: img6 },
      { name: "Marshall Kilburn II Bluetooth", image: img1 },
      { name: "Marshall Kilburn II Bluetooth", image: img6 },
    ],
    linkText: "See more",
    linkHref: "#",
    layout: "grid-4",
  },
  {
    title: "Shop for your home essentials",
    items: [
      { name: "Cleaning Tools", image: img4 },
      { name: "Home Storage", image: img5 },
      { name: "Home Decor", image: img4 },
      { name: "Bedding", image: img4 },
    ],
    linkText: "See more",
    linkHref: "#",
    layout: "grid-4",
  },
  {
    title: "Get your game on",
    items: [{ name: "Gaming PC & Accessories", image: img3 }],
    linkText: "Shop gaming",
    linkHref: "#",
    layout: "single-large",
  },
  {
    title: "Shop deals in fashion",
    items: [
      { name: "Jeans under $50", image: img7 },
      { name: "Tops under $25", image: img8 },
      { name: "Dresses under $30", image: img7 },
      { name: "Shoes under $50", image: img8 },
    ],
    linkText: "See all deals",
    linkHref: "#",
    layout: "grid-4",
  },
//   {
//     title: "Top categories in Kitchen appliances",
//     items: [
//       { name: "Cooker", image: img5 },
//       { name: "Pots and plates", image: img5 },
//       { name: "Kettles", image: img5 },
//     ],
//     linkText: "Explore all products in Kitchen",
//     linkHref: "#",
//     layout: "grid-3-with-2-small",
//   },
//   {
//     title: "Refresh your space",
//     items: [
//       { name: "Dinning", image: img6 },
//       { name: "Home", image: img6 },
//       { name: "Kitchen", image: img6 },
//       { name: "Health and Beauty", image: img6 },
//     ],
//     linkText: "See more",
//     linkHref: "#",
//     layout: "grid-4",
//   },
//   {
//     title: "Save on gifts for dad",
//     items: [{ name: "Gifts for him", image: img7 }],
//     linkText: "See all deals",
//     linkHref: "#",
//     layout: "single-large",
//   },
//   {
//     title: "Toys under $25",
//     items: [{ name: "Shop now", image: img8 }],
//     linkText: "Shop now",
//     linkHref: "#",
//     layout: "single-large",
//   },
];

const CategoryCard = ({ category }: { category: CategoryCard }) => {
  return (
    <div className="bg-white p-5 rounded-sm shadow-sm hover:shadow-md transition-shadow duration-200">
      {/* Header */}
      <h3 className="text-xl font-bold text-gray-900 mb-4">{category.title}</h3>

      {/* Images Grid */}
      <div className="mb-4">
        {/* Layout: 4-grid (2x2) */}
        {category.layout === "grid-4" && (
          <div className="grid grid-cols-2 gap-3">
            {category.items.map((item, i) => (
              <div key={i} className="relative">
                <div className="aspect-square relative overflow-hidden rounded-sm bg-gray-100">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <p className="text-xs text-gray-700 mt-1.5 line-clamp-2">
                  {item.name}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* Layout: Single large image */}
        {category.layout === "single-large" && (
          <div className="relative aspect-[4/3] overflow-hidden rounded-sm bg-gray-100">
            <Image
              src={category.items[0].image}
              alt={category.items[0].name}
              fill
              className="object-cover hover:scale-105 transition-transform duration-300"
            />
          </div>
        )}

        {/* Layout: 1 large + 2 small */}
        {category.layout === "grid-3-with-2-small" && (
          <div className="grid grid-cols-2 gap-3">
            {/* Large image - takes full height */}
            <div className="row-span-2 relative">
              <div className="aspect-square relative overflow-hidden rounded-sm bg-gray-100">
                <Image
                  src={category.items[0].image}
                  alt={category.items[0].name}
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              <p className="text-xs text-gray-700 mt-1.5">
                {category.items[0].name}
              </p>
            </div>

            {/* Two smaller images stacked */}
            {category.items.slice(1, 3).map((item, i) => (
              <div key={i} className="relative">
                <div className="aspect-square relative overflow-hidden rounded-sm bg-gray-100">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <p className="text-xs text-gray-700 mt-1.5">{item.name}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Footer Link */}
      <Link
        href={category.linkHref}
        className="text-sm text-blue-600 hover:text-blue-800 hover:underline font-normal"
      >
        {category.linkText}
      </Link>
    </div>
  );
};

const CategoryGrid = () => {
  return (
    <section className="py-6 px-4 bg-gray-50">
      <div className="max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {categories.map((category, index) => (
            <CategoryCard key={index} category={category} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoryGrid;