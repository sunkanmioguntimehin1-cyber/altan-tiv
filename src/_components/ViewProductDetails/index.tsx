"use client";

import React from "react";
import { CheckCircle, Heart, Share2, Star } from "lucide-react";
import Image from "next/image";
import productImg1 from "@/assets/images/productImg1.png";
import ProductCard from "./SimilarProductList";
import SimilarProductList from "./SimilarProductList";

const ViewProductDetails = () => {
  const imgArray = [
    {
      image: productImg1,
    },
    {
      image: productImg1,
    },
    {
      image: productImg1,
    },
    {
      image: productImg1,
    },
    {
      image: productImg1,
    },
  ];
  return (
    <div>
      <div className="max-w-7xl mx-auto px-4 py-6 bg-[#f5f5f5]">
        {/* PRODUCT CARD */}
        <div className="bg-white border border-[#F8D7C5] rounded-lg p-6 mb-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* IMAGE GALLERY */}
            <div className="flex gap-4">
              <div className="flex flex-col gap-2">
                {imgArray.map((item, index) => (
                  <div
                    key={index}
                    className="w-20 h-20 border border-[#D7D7D7] rounded-md overflow-hidden flex items-center justify-center"
                  >
                    <Image
                      src={item.image}
                      alt="thumbnail"
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>

              <div className="flex-1 border border-[#D7D7D7] rounded-lg flex items-center justify-center relative">
                <Image
                  src={productImg1}
                  alt="product"
                  className="max-h-[420px] object-contain"
                />
              </div>
            </div>

            {/* PRODUCT INFO */}
            <div className="flex flex-col">
              <div className="flex flex-row items-center justify-between w-full">
                <h1 className="text-xl font-semibold leading-snug  pr-2">
                  MSI Katana 15 HX 15.6” 165Hz QHD+ Gaming Laptop: Intel Core
                  i9-14900HX, NVIDIA GeForce RTX 5070, 32GB DDR5, 1TB NVMe
                </h1>
                <div>
                  <Heart className="w-5 h-5 cursor-pointer text-[#F8D7C5]" />
                </div>
              </div>

              <p className="text-sm text-gray-500 mb-3">
                Brand:{" "}
                <span className="text-blue-600">
                  XIAOMI | Similar products from XIAOMI
                </span>
              </p>
              <div className=" my-2 border border-[#E3E3E3]" />

              {/* PRICE */}
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-red-600 text-lg font-bold">-6%</span>
                  <span className="text-2xl font-bold">$448.67</span>
                </div>

                <p className="text-sm text-gray-600 mb-3">
                  Delivery <span className="font-medium">Fri, Dec 28</span>
                </p>

                <p className="text-sm text-red-600 mb-3 flex items-center gap-1">
                  ⏱ <span>2 units left</span>
                </p>
              </div>
              <div className=" my-2 border border-[#E3E3E3]" />

              <p className="text-sm text-gray-600 mb-4">
                + shipping from $95 to LEKKI – AJAH
              </p>

              {/* RATING */}
              <div className="flex items-center gap-2 mb-5">
                {[1, 2, 3, 4].map((i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 fill-orange-500 text-orange-500"
                  />
                ))}
                <Star className="w-4 h-4 text-gray-300" />
                <span className="text-sm text-blue-600">
                  (872 Verified ratings)
                </span>
              </div>

              {/* CTA */}
              <button className="w-full py-1.5 sm:py-2 bg-[#FFD4C4] hover:bg-[#FFC4B0] text-gray-800 text-xs sm:text-sm font-medium rounded transition-colors">
                Add to cart
              </button>

              {/* SHARE */}
              <div className="text-sm text-gray-600">
                Share this product
                <div className="flex gap-4 mt-2">
                  <Share2 className="w-5 h-5 cursor-pointer" />
                  <Heart className="w-5 h-5 cursor-pointer" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ABOUT ITEM */}
        <div className="bg-white border border-[#F8D7C5] rounded-lg p-6 mb-6">
          <h2 className="text-xl text-[#828282] font-bold mb-4">
            About this item
          </h2>
          <ul className="space-y-2 text-sm text-[#828282] list-disc list-inside">
            <ul className="list-disc list-inside text-[#828282] space-y-2 text-sm md:text-base">
              <li>
                USA MARKET ONLY WORK ON TMOBILE MINT TELLO OR ANY UNDER TMOBILE
                NETWORK .OUTSIDE USA WORKS ANY GSM CARRIER
              </li>
              <li>SIM GSM FCC ID: 2AFZZC4AG</li>
              <li>
                Dual sim + Micro SD Slot : 4G : LTE FDD: 1/2/3/4/5/7/8/20/28/66
                4G : LTE TDD: 38/40/41 - 3G : 2/4/5/8 2G Quad Band
              </li>
              <li>{`s`}</li>
              <li>
                MediaTek Helio G85 processor12nm process, octa-coreCPU:Arm
                Cortex-A75 @ 2.0GHzArm Cortex-A55 @ 1.8GHzGPU: Arm Mali-G52 MC2
              </li>
              <li>
                Film Camera | HDR mode | Night mode | Portrait mode | 50MP mode
                | Time-lapse50MP main camera5P lens, f/1.8MP macro
                camera7/2.4Auxiliary lensRear camera video features1080P
                1920x1080 30fps720P 1280x720 30fps - Rear Camera 8MP
              </li>
              <li>
                Security side fingerprint sensor AI face unlock / - 3.5mm
                headphone jack Supports FM radio(with headphone jack) Wi-Fi:
                2.4GHz | 5GHzBluetooth 5.3Supports AAC / SBC
              </li>
              <li>GPS | Glonass | Galileo | Beidou</li>
              <li>
                Virtual proximity sensor | Ambient light sensor | Accelerometer
                | Electronic compass
              </li>
            </ul>
          </ul>

          <button className="text-red-600 text-sm mt-4 cursor-pointer">
            Report an issue with this product or seller
          </button>
        </div>

        {/* CUSTOMER FEEDBACK */}
        <div className="bg-white border border-[#F8D7C5] rounded-lg p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="font-semibold text-lg">
              Verified Customer Feedback
            </h2>
            <span className="text-orange-500 cursor-pointer">See All</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* SUMMARY */}
            <div className="bg-white p-4 rounded-lg">
              {/* Header */}
              <div className="text-center bg-[#F3F3F3] py-4  mb-4">
                <p className="text-xs uppercase font-semibold text-gray-500">
                  VERIFIED RATINGS (872)
                </p>
                <p className="text-3xl font-bold text-orange-500 mt-1">4/5</p>
                <div className="flex justify-center  gap-1 mt-2">
                  {[1, 2, 3, 4].map((i) => (
                    <Star
                      key={i}
                      className="w-5 h-5 fill-orange-500 text-orange-500"
                    />
                  ))}
                  <Star className="w-5 h-5 text-gray-300" />
                </div>
                <p className="text-xs text-gray-500 mt-2">
                  872 verified ratings
                </p>
              </div>

              {/* Rating Breakdown */}
              <div className="space-y-2">
                {[5, 4, 3, 2, 1].map((stars, i) => {
                  const counts = [472, 182, 78, 62, 77];
                  const percentage = Math.round((counts[i] / 872) * 100);
                  return (
                    <div key={stars} className="flex items-center gap-2">
                      <span className="text-sm font-medium w-6 text-right">
                        {stars}
                      </span>
                      <Star className="w-4 h-4 fill-orange-500 text-orange-500" />
                      <div className="flex-1 h-2 bg-gray-200 rounded overflow-hidden">
                        <div
                          className="h-full bg-orange-500 rounded"
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                      <span className="text-xs text-gray-600 ml-2">
                        ({counts[i]})
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* REVIEWS */}
            <div className="md:col-span-2 space-y-6  text-white">
              {/* Header */}
              <h3 className="text-sm uppercase font-semibold text-gray-300">
                COMMENTS FROM VERIFIED PURCHASERS (3)
              </h3>

              {[1, 2, 3].map((i) => (
                <div key={i} className="border-b border-gray-700 pb-4 pt-2">
                  {/* Stars */}
                  <div className="flex gap-1 mb-2">
                    {[1, 2, 3, 4].map((s) => (
                      <Star
                        key={s}
                        className="w-4 h-4 fill-orange-500 text-orange-500"
                      />
                    ))}
                    <Star className="w-4 h-4 text-gray-500" />
                  </div>

                  {/* Review Title */}
                  <p className="font-medium text-white mb-1">I love it</p>

                  {/* Review Body */}
                  <p className="text-sm text-gray-400 mb-2">
                    It’s in good condition
                  </p>

                  {/* Footer: Date + Verified Badge */}
                  <div className="flex justify-between items-center text-xs text-gray-500">
                    <span>28-02-2025 by Juliet</span>
                    <span className="flex items-center gap-1 text-green-400">
                      <CheckCircle className="w-4 h-4" />
                      Verified Purchase
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <SimilarProductList />
    </div>
  );
};

export default ViewProductDetails;
