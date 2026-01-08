


// // components/CategoryBanners.tsx
// "use client";

// import Image from "next/image";
// import Link from "next/link";

// // Types
// interface Banner {
//   title: string;
//   buttonText: string;
//   buttonHref: string;
//   image: string;
//   bgColor: string;
//   textColor: string;
//   buttonBgColor: string;
// }



// // Sample data – replace with your real images
// import img1 from "@/assets/images/img1.png";
// import img2 from "@/assets/images/img2.png";
// import img3 from "@/assets/images/img3.png";
// import img4 from "@/assets/images/img4.png";

// const banners: Banner[] = [
//   {
//     title: "Shop holiday gift for friends and family back home",
//     buttonText: "SHOP NOW",
//     buttonHref: "#",
//     image:
//       "https://m.media-amazon.com/images/I/61zWFTCfWeL._AC_UF1000,1000_QL80_.jpg",
//     bgColor: "bg-[#FF6347]",
//     textColor: "text-white",
//     buttonBgColor: "bg-white/10 border border-white",
//   },
//   {
//     title: "Why go through stress getting food items",
//     buttonText: "SHOP NOW",
//     buttonHref: "#",
//     image:
//       "https://m.media-amazon.com/images/I/61zWFTCfWeL._AC_UF1000,1000_QL80_.jpg",
//     bgColor: "bg-[#FFE4E1]",
//     textColor: "text-[#430B05]",
//     buttonBgColor: "bg-[#FF8B7A]",
//   },
//   {
//     title: "Upgrade your gaming gear.",
//     buttonText: "SHOP NOW",
//     buttonHref: "#",
//     image:
//       "https://m.media-amazon.com/images/I/61zWFTCfWeL._AC_UF1000,1000_QL80_.jpg",
//     bgColor: "bg-[#FFD966]",
//     textColor: "text-[#430B05]",
//     buttonBgColor: "bg-[#FF9B5A]",
//   },
//   {
//     title: "Naija food, delivered abroad.",
//     buttonText: "SHOP NOW",
//     buttonHref: "#",
//     image:
//       "https://m.media-amazon.com/images/I/61zWFTCfWeL._AC_UF1000,1000_QL80_.jpg",
//     bgColor: "bg-[#90C695]",
//     textColor: "text-[#430B05]",
//     buttonBgColor: "bg-[#5FA866]",
//   },
// ];

// const BannerCard = ({ banner }: { banner: Banner }) => {
//   return (
//     <div className={` overflow-hidden rounded-2xl ${banner.bgColor} h-[400px]`}>
//       {/* Content - Top Left */}
//       <div className="p-6 ">
//         {/* Title */}
//         <h3 className={`text-[26px] font-bold ${banner.textColor} mb-6 leading-tight`}>
//           {banner.title}
//         </h3>

//         {/* Button */}
//         <Link
//           href={banner.buttonHref}
//           className={`inline-block px-5 py-2 ${banner.buttonBgColor} text-white text-xs font-bold rounded tracking-wider hover:opacity-90 transition-opacity`}
//         >
//           {banner.buttonText}
//         </Link>
//       </div>

//       {/* Image - Bottom Right */}
//       <div className="">
        // <Image
        //   src={banner.image}
        //   alt={banner.title}
        //   fill
        //   className="object-cover object-bottom rounded-tl-3xl"
        // />
//       </div>
//     </div>
//   );
// };

// const CategoryBanners = () => {
//   return (
//     <section className="py-5 px-4 bg-[#E8E8E8]">
//       <div className="max-w-[1400px] mx-auto">
//         {/* Grid: responsive */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
//           {banners.map((banner, index) => (
//             <BannerCard key={index} banner={banner} />
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default CategoryBanners;



import Image from "next/image";
import React from "react";

// Types
interface Banner {
  title: string;
  buttonText: string;
  buttonHref: string;
  image: string;
  bgColor: string;
  textColor: string;
  buttonBgColor: string;
}

const banners: Banner[] = [
  {
    title: "Shop holiday gift for friends and family back home",
    buttonText: "SHOP NOW",
    buttonHref: "#",
    image:
      "https://images.unsplash.com/photo-1513885535751-8b9238bd345a?w=400&h=300&fit=crop",
    bgColor: "bg-[#FF6347]",
    textColor: "text-white",
    buttonBgColor: "bg-white/20 border border-white/40",
  },
  {
    title: "Why go through stress getting food items",
    buttonText: "SHOP NOW",
    buttonHref: "#",
    image:
      "https://images.unsplash.com/photo-1603354350317-6f7aaa5911c5?w=400&h=300&fit=crop",
    bgColor: "bg-[#FFE4E1]",
    textColor: "text-[#430B05]",
    buttonBgColor: "bg-[#FF8B7A]",
  },
  {
    title: "Upgrade your gaming gear.",
    buttonText: "SHOP NOW",
    buttonHref: "#",
    image:
      "https://images.unsplash.com/photo-1552820728-8b83bb6b773f?w=400&h=300&fit=crop",
    bgColor: "bg-[#FFD966]",
    textColor: "text-[#430B05]",
    buttonBgColor: "bg-[#FF9B5A]",
  },
  {
    title: "Naija food, delivered abroad.",
    buttonText: "SHOP NOW",
    buttonHref: "#",
    image:
      "https://images.unsplash.com/photo-1552820728-8b83bb6b773f?w=400&h=300&fit=crop",
    bgColor: "bg-[#90C695]",
    textColor: "text-[#430B05]",
    buttonBgColor: "bg-[#5FA866]",
  },
];

const BannerCard = ({ banner }: { banner: Banner }) => {
  return (
    <div
      className={`relative overflow-hidden rounded-lg ${banner.bgColor} h-[400px] flex flex-col`}
    >
      {/* Content - Top Section */}
      <div className="p-4 flex-shrink-0">
        {/* Title */}
        <h3
          className={`text-[21px] font-bold ${banner.textColor} mb-6 leading-tight`}
        >
          {banner.title}
        </h3>

        {/* Button */}
        <a
          href={banner.buttonHref}
          className={`inline-block px-5 py-2.5 ${banner.buttonBgColor} text-white text-xs font-bold rounded tracking-wider hover:opacity-90 transition-opacity w-fit`}
        >
          {banner.buttonText}
        </a>
      </div>

      {/* Image - Bottom Section (Full Width) */}
      <div className="flex-1 relative mt-auto">
        
        <Image
          src={banner.image}
          alt={banner.title}
          fill
          className="object-cover object-bottom"
        />
      </div>
    </div>
  );
};

const CategoryBanners = () => {
  return (
    <section className="py-8 px-4 bg-[#E8E8E8]">
      <div className="max-w-[1400px] mx-auto">
        {/* Grid: responsive */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {banners.map((banner, index) => (
            <BannerCard key={index} banner={banner} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoryBanners;