// components/NewsLetter.tsx
"use client";

import React, { useState } from "react";

const NewsLetter = () => {
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Add your subscription logic here
    console.log("Subscribed with:", email);
    setEmail(""); // Optional: clear input after submit
  };

  return (
    <div className=" py-8 px-4 sm:px-6 lg:px-8 rounded-lg  mx-auto text-center">
      {/* Headline */}
      <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4">
        Want to know more about our offers?
      </h2>

      {/* Form */}
      <form
        onSubmit={handleSubmit}
        className="flex flex-col max-w-md mx-auto sm:flex-row gap-2"
      >
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
          className="flex-1 px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
          required
        />
        <button
          type="submit"
          className="px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white text-sm font-medium rounded-md transition-colors whitespace-nowrap"
        >
          Subscribe
        </button>
      </form>

      {/* Privacy Policy Link */}
      <p className="text-xs text-gray-500 mt-3">
        We care about your data in our{" "}
        <a href="/privacy-policy" className="text-blue-600 hover:underline">
          privacy policy
        </a>
      </p>
    </div>
  );
};

export default NewsLetter;
