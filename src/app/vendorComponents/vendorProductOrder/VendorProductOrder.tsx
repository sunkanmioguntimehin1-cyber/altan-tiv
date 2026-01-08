"use client";
import React from "react";

const VendorProductOrder = () => {
  const orders = [
    {
      id: 1,
      image:
        "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=200&h=200&fit=crop",
      name: `MSI Katana 15 HX 15.6" 165Hz QHD+ Gaming Laptop: Intel Core i9-14900HX, NVIDIA Geforce RTX 5070, 32GB DDR5, 1TB NVMe`,
      quantity: 1,
      location: "Lekki Phase 1, Lagos Nigeria",
    },
    {
      id: 2,
      image:
        "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=200&h=200&fit=crop",
      name: `MSI Katana 15 HX 15.6" 165Hz QHD+ Gaming Laptop: Intel Core i9-14900HX, NVIDIA Geforce RTX 5070, 32GB DDR5, 1TB NVMe`,
      quantity: 1,
      location: "Lekki Phase 1, Lagos Nigeria",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">Orders</h1>

        <div className="bg-white rounded-lg shadow-sm p-8">
          <div className="space-y-8">
            {orders.map((order, index) => (
              <div key={order.id}>
                <div className="flex items-start gap-6">
                  {/* Product Image */}
                  <div className="flex-shrink-0">
                    <img
                      src={order.image}
                      alt={order.name}
                      className="w-24 h-24 object-cover rounded-lg"
                    />
                  </div>

                  {/* Product Details */}
                  <div className="flex-1">
                    <h3 className="text-gray-800 font-medium text-base leading-relaxed mb-2">
                      {order.name}
                    </h3>
                    <p className="text-sm text-gray-600">
                      Qty:{" "}
                      <span className="text-orange-600">{order.quantity}</span>
                    </p>
                  </div>

                  {/* Order Location and Action */}
                  <div className="flex-shrink-0 text-right">
                    <div className="mb-3">
                      <p className="text-sm font-semibold text-gray-700 mb-1">
                        order location:
                      </p>
                      <p className="text-sm text-gray-600">{order.location}</p>
                    </div>
                    <button className="w-48 px-6 py-2.5 bg-orange-200 text-orange-800 rounded-lg font-medium hover:bg-orange-300 transition-colors border border-orange-300">
                      Confirm order
                    </button>
                  </div>
                </div>

                {/* Divider between orders (except for last item) */}
                {index < orders.length - 1 && (
                  <div className="mt-8 border-t border-gray-200"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default VendorProductOrder;
