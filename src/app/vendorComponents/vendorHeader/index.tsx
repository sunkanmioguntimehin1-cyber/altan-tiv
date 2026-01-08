"use client";
import React, { useState } from "react";
import Image from "next/image";
import {
  Search,
  Mail,
  Bell,
  User,
  ChevronDown,
  ShoppingBag,
} from "lucide-react";
import Logo from "@/customComp/Logo";
import { useGetUserApi } from "@/lib/hooks/useGetUserApi";
import { getInitials } from "@/utils/getInitials";
import { useRouter } from "next/navigation";

export const VendorHeader: React.FC = () => {
  const router = useRouter();
  const getUserData = useGetUserApi();
  const [searchQuery, setSearchQuery] = useState("");
  const isLogged = false;
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-40 bg-orange-600 text-white">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <div className="h-16 flex items-center justify-between gap-3">
            {/* LEFT: Logo */}
            <div className="flex items-center gap-2">
             
              <Logo height={32} />
            </div>

            {/* CENTER: Search Bar */}
            <div className="flex-1 max-w-xl mx-4">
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

            {/* RIGHT: Action Buttons and User Profile */}
            <div className="flex items-center gap-3">
              {/* Add New Product Button */}
              <button className="bg-white/20 hover:bg-white/30 px-4 py-2 rounded-md text-sm font-medium transition" onClick={()=>{
                router.push("/vendor/create-product");
              }}>
                Add new product
              </button>

              {/* Email Icon */}
              <button className="p-2 hover:bg-white/10 rounded-full transition">
                <Mail className="h-5 w-5" />
              </button>

              {/* Notification Bell with Badge */}
              <button className="relative p-2 hover:bg-white/10 rounded-full transition">
                <Bell className="h-5 w-5" />
                <span className="absolute -top-1 -right-1 h-5 w-5 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center">
                  1
                </span>
              </button>

              {/* User Profile with Dropdown */}
              <div className="relative">
                <button
                  className="flex items-center gap-2 hover:bg-white/10 px-2 py-1.5 rounded-full transition"
                  onClick={() => {
                    if (!isLogged) {
                      setShowAuthModal(true);
                    } else {
                      setShowUserMenu(!showUserMenu);
                    }
                  }}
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
                        {getInitials(
                          getUserData?.data?.data?.full_name || "JD"
                        )}
                      </span>
                    )}
                  </div>
                  {isLogged ? (
                    <span className="text-sm font-medium">John Doe</span>
                  ) : (
                    <span className="text-sm font-medium">login</span>
                  )}
                  <ChevronDown className="h-4 w-4" />
                </button>

                {/* User Menu Dropdown */}
                {showUserMenu && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-2 z-50">
                    <button className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left">
                      My Account
                    </button>
                    <button className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left">
                      Orders
                    </button>
                    <button className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left">
                      Settings
                    </button>
                    <hr className="my-2 border-gray-200" />
                    <button className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left">
                      Logout
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </header>
     
    </>
  );
};
