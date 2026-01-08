
"use client";
import React, { useState } from "react";
import Image from "next/image";
import { Search, MapPin, ShoppingCart, Menu } from "lucide-react";
import Logo from "@/customComp/Logo";
import { useGetUserApi } from "@/lib/hooks/useGetUserApi";
import { getInitials } from "@/utils/getInitials";
import RegisterUserModal from "../authComp/registerUserModal/page";

export const Header: React.FC = () => {
  const getUserData = useGetUserApi();
  const [searchQuery, setSearchQuery] = useState("");
  const isLogged = false;
    const [showAuthModal, setShowAuthModal] = useState(false);
  

  return (
    <>
      <header className="sticky top-0 z-40 bg-orange-600 text-white">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <div className="h-16 flex items-center justify-between gap-3">
            {/* LEFT: Logo + Mobile Menu */}
            <div className="flex items-center gap-2 sm:gap-3 min-w-0">
              <button className="lg:hidden p-1.5">
                <Menu className="h-6 w-6" />
              </button>
              <Logo height={32} />
            </div>

            {/* CENTER: Search Bar - Hidden on very small screens, grows smartly */}
            <div className="hidden sm:block flex-1 max-w-xl mx-4">
              <div className="relative">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="SEARCH"
                  className="w-full h-10 px-4 pr-11 bg-white/20 backdrop-blur-sm border border-white/30 rounded-full text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/40 text-sm"
                />
                <button className="absolute right-1 top-1/2 -translate-y-1/2 p-2 bg-white rounded-full hover:bg-gray-50 transition">
                  <Search className="h-4 w-4 text-orange-600" />
                </button>
              </div>
            </div>

            {/* Mobile Search Icon (only visible <sm) */}
            {/* <button className="sm:hidden p-2">
            <Search className="h-6 w-6" />
          </button> */}

            {/* RIGHT: Location, Cart, Profile */}
            <div className="flex items-center gap-3 sm:gap-5">
              {/* Location - Hidden on mobile, shown from sm+ */}
              <button className="hidden sm:flex items-center gap-1.5 text-sm hover:bg-white/10 px-3 py-1.5 rounded-full transition">
                <MapPin className="h-4 w-4" />
                <span className="hidden md:inline">Lag, Nig</span>
                <svg
                  className="h-3 w-3 md:hidden"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>

              {/* Cart */}
              <button className="relative p-2 hover:bg-white/10 rounded-full transition">
              
                <ShoppingCart className="h-6 w-6" />
                <span className="absolute -top-1 -right-1 h-5 w-5 bg-white text-orange-600 text-xs font-bold rounded-full flex items-center justify-center">
                  0
                </span>
              </button>

              {/* Profile */}
              <button
                className="flex items-center gap-2 hover:bg-white/10 px-2 py-1.5 rounded-full transition"
                
                onClick={() => !isLogged && setShowAuthModal(true)}
              >
                
                <div className="h-8 w-8 rounded-full overflow-hidden bg-white/20 border border-white/40 flex items-center justify-center">
                  {getUserData?.data?.data?.profile_img ? (
                    <Image
                      src={getUserData.data.data.profile_img}
                      alt="Profile"
                      width={32}
                      height={32}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <span className="text-xs font-bold">
                      {getInitials(getUserData?.data?.data?.full_name || "JD")}
                    </span>
                  )}
                </div>
                {/* Name only visible on larger screens */}
                {isLogged ? (
                  <span className="hidden lg:block text-sm font-medium">
                    John Doe
                  </span>
                ) : (
                  <span className="hidden lg:block text-sm font-medium">
                    login
                  </span>
                )}
              </button>
            </div>
          </div>

          {/* Mobile Search Bar (appears below header when search icon tapped) */}
          <div className="sm:hidden -mx-4 px-4 pb-3 bg-orange-600 border-t border-white/20">
            <div className="relative mt-3">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products, brands..."
                className="w-full h-11 px-4 pr-12 bg-white/20 backdrop-blur-sm border border-white/30 rounded-full text-white placeholder-white/60 focus:outline-none text-base"
              />
              <button className="absolute right-5 top-1/2 -translate-y-1/2 p-2.5 bg-white rounded-full">
                <Search className="h-5 w-5 text-orange-600" />
              </button>
            </div>
          </div>
        </div>
      </header>
      {showAuthModal && (
        <RegisterUserModal setShowAuthModal={setShowAuthModal} />
      )}
    </>
  );
};