// "use client";
// import React, { useState } from "react";
// import { Menu, ChevronDown } from "lucide-react";

// const categories = [
//   "Bundle deals",
//   "Choice",
//   "Food Items",
//   "Home improvements and lighting",
//   "Women clothing",
//   "Lingerie & Loungewear",
//   "More",
// ];

// export const CategoriesHeader: React.FC = () => {
//   const [isOpen, setIsOpen] = useState(false);

//   return (
//     <div className="bg-white border-b border-gray-200 py-2.5 px-4 sm:px-6 lg:px-8 relative">
//       <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
//         <div className="flex items-center h-12 overflow-x-auto scrollbar-hide">
//           {/* All Categories Button */}
//           <button
//             onClick={() => setIsOpen(!isOpen)}
//             className="flex items-center gap-2 px-5 py-2.5 bg-[#F3F3F3] border border-orange-200  rounded-full  font-medium hover:bg-orange-100 transition-colors whitespace-nowrap"
//           >
//             <Menu className="h-5 w-5" />
//             All Categories
//             <ChevronDown
//               className={`h-4 w-4 transition-transform ${
//                 isOpen ? "rotate-180" : ""
//               }`}
//             />
//           </button>

//           {/* Horizontal Category Links */}
//           <div className="flex items-center gap-8 ml-10">
//             {categories.map((category, index) => (
//               <button
//                 key={index}
//                 className="text-gray-700 hover:text-orange-600 font-medium text-sm whitespace-nowrap transition-colors"
//               >
//                 {category}
//                 {category === "More" && (
//                   <ChevronDown className="inline h-4 w-4 ml-1" />
//                 )}
//               </button>
//             ))}
//           </div>
//         </div>
//       </div>

//       {/* Optional: Dropdown menu when "All Categories" is clicked */}
//       {isOpen && (
//         <div className="absolute top-full left-0 right-0 bg-white border-t border-gray-200 shadow-lg z-50">
//           <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8 py-6">
//             <p className="text-gray-500">Category list goes here...</p>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };


"use client";
import React, { useState } from "react";
import { Menu, ChevronDown } from "lucide-react";

const categories = [
  "Bundle deals",
  "Choice",
  "Food Items",
  "Home improvements and lighting",
  "Women clothing",
  "Lingerie & Loungewear",
  "More",
];

const allCategories = [
  "Health insurance plans",
  "Pharmacy",
  "Join Alta delivery (24-48hrs)",
  "Village grocery deliveries / upcountry",
  "Abattoirs /butchering deliveries",
  "Livestock deliveries",
  "Burial representation / native dancers and hired cryers",
  "School fees for family",
  "Support your Charity",
  "Used car purchase - (vin & mileage verification)",
  "Home purchase - (City)",
  "Village home construction",
  "Village pharmacy delivery",
];

export const CategoriesHeader: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="bg-white border-b border-gray-200 py-2.5 px-4 sm:px-6 lg:px-8 relative">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <div className="flex items-center h-12 overflow-x-auto scrollbar-hide">
          {/* All Categories Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="flex items-center gap-2 px-5 py-2.5 bg-[#F3F3F3] border border-orange-200 rounded-full font-medium hover:bg-orange-100 transition-colors whitespace-nowrap"
          >
            <Menu className="h-5 w-5" />
            All Categories
            <ChevronDown
              className={`h-4 w-4 transition-transform ${
                isOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          {/* Horizontal Category Links */}
          <div className="flex items-center gap-8 ml-10">
            {categories.map((category, index) => (
              <button
                key={index}
                className="text-gray-700 hover:text-orange-600 font-medium text-sm whitespace-nowrap transition-colors"
              >
                {category}
                {category === "More" && (
                  <ChevronDown className="inline h-4 w-4 ml-1" />
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Dropdown menu when "All Categories" is clicked */}
      {isOpen && (
        <div className="absolute top-full left-0 right-0 bg-white border-t border-gray-200 shadow-lg z-50 max-h-[70vh] overflow-y-auto">
          <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8 py-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
              {allCategories.map((category, index) => (
                <button
                  key={index}
                  className="text-left px-4 py-2.5 text-sm text-gray-700 hover:bg-orange-50 hover:text-orange-600 rounded-lg transition-colors"
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};