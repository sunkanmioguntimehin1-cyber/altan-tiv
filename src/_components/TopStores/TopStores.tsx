// components/TopStores.tsx
"use client";

import Image from "next/image";

interface Store {
  id: number;
  name: string;
  location: string;
  image: string;
}

// Replace with your real API later
const topStores: Store[] = [
  {
    id: 1,
    name: "Business Name",
    location: "Lagos, Nigeria",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=400&h=400&fit=crop",
  },
  {
    id: 2,
    name: "Business Name",
    location: "Lagos, Nigeria",
    image:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&h=400&fit=crop",
  },
  {
    id: 3,
    name: "Business Name",
    location: "Lagos, Nigeria",
    image:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&h=400&fit=crop",
  },
  {
    id: 4,
    name: "Business Name",
    location: "Lagos, Nigeria",
    image:
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop",
  },
  {
    id: 5,
    name: "Business Name",
    location: "Lagos, Nigeria",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=400&h=400&fit=crop",
  },
  {
    id: 6,
    name: "Business Name",
    location: "Lagos, Nigeria",
    image:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&h=400&fit=crop",
  },
  {
    id: 7,
    name: "Business Name",
    location: "Lagos, Nigeria",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=400&h=400&fit=crop",
  },
  {
    id: 8,
    name: "Business Name",
    location: "Lagos, Nigeria",
    image:
      "https://images.unsplash.com/photo-1594736797933-d0501ba2fe65?w=400&h=400&fit=crop",
  },
  {
    id: 9,
    name: "Business Name",
    location: "Lagos, Nigeria",
    image:
      "https://images.unsplash.com/photo-1604719312566-8912e9227c05?w=400&h=400&fit=crop",
  },
  {
    id: 10,
    name: "Business Name",
    location: "Lagos, Nigeria",
    image:
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop",
  },
  {
    id: 11,
    name: "Business Name",
    location: "Lagos, Nigeria",
    image:
      "https://images.unsplash.com/photo-1604719312566-8912e9227c05?w=400&h=400&fit=crop",
  },
  {
    id: 12,
    name: "Business Name",
    location: "Lagos, Nigeria",
    image:
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop",
  },
];

const StoreCard = ({ store }: { store: Store }) => {
  return (
    <div className="group cursor-pointer bg-white rounded-xl overflow-hidden hover:shadow-md transition-shadow duration-300">
      {/* Store Image */}
      <div className="aspect-[4/3] relative bg-gray-100 overflow-hidden">
        <Image
          src={store.image}
          alt={store.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>

      {/* Store Info */}
      <div className="p-4">
        <h3 className="font-bold text-gray-900 text-base mb-0.5">
          {store.name}
        </h3>
        <p className="text-sm text-gray-600">{store.location}</p>
      </div>
    </div>
  );
};

const TopStores = () => {
  return (
    <section className="py-8 sm:py-12 px-4 bg-[#FAF5F0]">
      <div className="max-w-[1400px] mx-auto">
        {/* Title */}
        <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-8 sm:mb-10">
          Top Stores
        </h2>

        {/* Grid - 5 columns on desktop, responsive on smaller screens */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-5">
          {topStores.map((store) => (
            <StoreCard key={store.id} store={store} />
          ))}
        </div>

        {/* View All Button */}
        <div className="mt-10 sm:mt-12">
          <button className="px-8 py-2.5 border-2 border-gray-800 text-gray-900 text-sm font-semibold rounded hover:bg-gray-900 hover:text-white transition-colors tracking-wide uppercase">
            View All
          </button>
        </div>
      </div>
    </section>
  );
};

export default TopStores;
