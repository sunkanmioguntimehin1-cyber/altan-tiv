 "use client"

import {
  CreditCard,
  LifeBuoy,
  Package,
  Settings,
  ShoppingCart,
} from "lucide-react";
import { useRouter } from "next/navigation";


const VendorLeftSiderbar = () => {
  const router = useRouter()
  return (
    <div className=" inset-y-0 left-0 h-full bg-white border-r border-gray-200 flex flex-col">
      {/* Header with Title */}
      <div className="px-6 py-6">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center">
            <div className="w-4 h-4 bg-white rounded-full"></div>
          </div>
          <h1 className="text-lg font-semibold text-gray-900">Untitled</h1>
        </div>

        {/* Lorem Ipsum Text */}
        <div className="mt-4 text-sm text-gray-600 leading-relaxed">
          <p className="mb-3">
            Lorem ipsum dolor sit amet consectetur. Amet leo tortor sit massa.
            Orci lacus nulla euismod tinciduntparturient viverra.
          </p>
          <p>
            Orci felis lectus eget in pharetra eget tincidunt. Etiam euismod Leo
            gravida a pulvinar facilisi. Tellus rutrum rhoncus sed erat at
            velit.
          </p>
        </div>
      </div>

      {/* Navigation Menu */}
      <nav className="flex-1 px-4 space-y-1">
        {/* Shop - Highlighted */}
        <div className="flex items-center justify-between px-3 py-2.5 bg-orange-50 rounded-lg text-orange-600 font-medium cursor-pointer" onClick={()=>{
          router.push("/vendor")
        }}>
          <div className="flex items-center gap-3">
            <ShoppingCart className="w-5 h-5" />
            <span>Shop</span>
          </div>
          <span className="bg-orange-500 text-white text-xs font-semibold px-2 py-0.5 rounded-full min-w-[24px] text-center">
            10
          </span>
        </div>

        {/* Orders */}
        <div className="flex items-center gap-3 px-3 py-2.5 text-gray-700 hover:bg-gray-50 rounded-lg cursor-pointer" onClick={()=>{
          router.push("/vendor/product-order")
        }}>
          <Package className="w-5 h-5" />
          <span>Orders</span>
        </div>

        {/* Payments */}
        <div className="flex items-center gap-3 px-3 py-2.5 text-gray-700 hover:bg-gray-50 rounded-lg cursor-pointer">
          <CreditCard className="w-5 h-5" />
          <span>Payments</span>
        </div>
      </nav>

      {/* Bottom Section */}
      <div className="px-4 pb-4">
        {/* Support & Settings */}
        <div className="space-y-1 mb-4">
          <div className="flex items-center gap-3 px-3 py-2.5 text-gray-700 hover:bg-gray-50 rounded-lg cursor-pointer">
            <LifeBuoy className="w-5 h-5" />
            <span>Support</span>
          </div>

          <div className="flex items-center gap-3 px-3 py-2.5 text-gray-700 hover:bg-gray-50 rounded-lg cursor-pointer">
            <Settings className="w-5 h-5" />
            <span>Settings</span>
          </div>
        </div>

        {/* New Features Banner */}
        <div className="bg-orange-50 rounded-lg p-4 mb-4">
          <p className="text-sm font-semibold text-red-600 mb-1">
            New features available!
          </p>
          <p className="text-sm text-gray-700 mb-3">
            Check out the new dashboard view. Pages now load faster.
          </p>

          {/* Illustration */}
          <div className="bg-orange-200 rounded-lg h-24 mb-3 relative overflow-hidden">
            <div className="absolute inset-0 flex items-center justify-center">
              {/* Simplified card illustration */}
              <div className="flex gap-2">
                {[0, 1, 2].map((i) => (
                  <div
                    key={i}
                    className="w-12 h-16 bg-white rounded-lg shadow-md transform rotate-12 flex items-center justify-center"
                  >
                    <div className="w-6 h-6 rounded-full bg-purple-500"></div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button className="text-sm text-gray-600 hover:text-gray-900">
              Dismiss
            </button>
            <button className="text-sm font-medium text-orange-600 hover:text-orange-700">
              {` What's new?`}
            </button>
          </div>
        </div>

        {/* User Profile */}
        <div className="flex items-center justify-between gap-3 p-2 hover:bg-gray-50 rounded-lg cursor-pointer">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gray-300 flex items-center justify-center overflow-hidden">
              <span className="text-gray-600 font-medium text-sm">OR</span>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-900">Olivia Rhye</p>
              <p className="text-xs text-gray-500">olivia@untitledui.com</p>
            </div>
          </div>
          <svg
            className="w-5 h-5 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 5l7 7-7 7"
            />
          </svg>
        </div>
      </div>
    </div>
  );
};

export default VendorLeftSiderbar;
