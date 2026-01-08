// components/VendorCTA.tsx
"use client";

import Image from "next/image";
import Link from "next/link";

const VendorCTA = () => {
  return (
    <section className="relative w-full bg-[#FF6B35] py-16 sm:py-20 lg:py-24 overflow-hidden">
      <div className="relative max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Left: Text & Buttons */}
          <div className="text-white space-y-6 lg:space-y-8">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.1]">
              No long-term
              <br />
              contracts.
              <br />
              No catches.
            </h2>

            <p className="text-lg sm:text-xl lg:text-2xl font-normal">
              Signup as a vendor and grow your business
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <Link
                href="/vendor/signup"
                className="px-8 py-3 bg-white text-gray-900 font-semibold rounded-md hover:bg-gray-100 transition shadow-sm"
              >
                Learn more
              </Link>

              <Link
                href="/register"
                className="px-8 py-3 bg-[#C84A2A] text-white font-semibold rounded-md hover:bg-[#B43F23] transition shadow-sm"
              >
                Get started
              </Link>
            </div>
          </div>

          {/* Right: Grid of Images */}
          <div className="relative">
            {/* Desktop & Tablet: Grid Layout */}
            <div className="hidden sm:grid grid-cols-3 gap-3 lg:gap-4">
              {/* Row 1 - 2 images */}
              <div className="col-span-3 grid grid-cols-2 gap-3 lg:gap-4">
                <div className="aspect-[4/3] relative rounded-lg overflow-hidden shadow-lg">
                  <Image
                    src="https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?w=600&h=600&fit=crop"
                    alt="Woman working at desk"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="aspect-[4/3] relative rounded-lg overflow-hidden shadow-lg">
                  <Image
                    src="https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?w=600&h=600&fit=crop"
                    alt="Person standing with tablet"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>

              {/* Row 2 - 3 images */}
              <div className="aspect-[4/3] relative rounded-lg overflow-hidden shadow-lg">
                <Image
                  src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&h=600&fit=crop"
                  alt="Office workspace"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="aspect-[4/3] relative rounded-lg overflow-hidden shadow-lg">
                <Image
                  src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=600&fit=crop"
                  alt="Business meeting"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="aspect-[4/3] relative rounded-lg overflow-hidden shadow-lg">
                <Image
                  src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&h=600&fit=crop"
                  alt="Team discussion"
                  fill
                  className="object-cover"
                />
              </div>

              {/* Row 3 - 1 image (centered, spans 2 cols starting from col 2) */}
              <div className="col-start-2 col-span-1 aspect-[4/3] relative rounded-lg overflow-hidden shadow-lg">
                <Image
                  src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=600&h=600&fit=crop"
                  alt="Person working on laptop"
                  fill
                  className="object-cover"
                />
              </div>
            </div>

            {/* Mobile: Simple 2-column grid */}
            <div className="sm:hidden grid grid-cols-2 gap-3">
              <div className="aspect-[4/3] relative rounded-lg overflow-hidden shadow-lg">
                <Image
                  src="https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?w=600&h=600&fit=crop"
                  alt="Woman working"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="aspect-[4/3] relative rounded-lg overflow-hidden shadow-lg">
                <Image
                  src="https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?w=600&h=600&fit=crop"
                  alt="Person with tablet"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="aspect-[4/3] relative rounded-lg overflow-hidden shadow-lg">
                <Image
                  src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=600&fit=crop"
                  alt="Meeting"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="aspect-[4/3] relative rounded-lg overflow-hidden shadow-lg">
                <Image
                  src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&h=600&fit=crop"
                  alt="Team"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VendorCTA;
