

"use client"
import AuthHeader from "@/_components/authComp/AuthHeader";
import Image from "next/image";
import React, { useState } from "react";
import registerImg from "@/assets/images/registerImg.png";
import { useRouter } from "next/navigation";
 // Import the image file



const RegisterPage = () => {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-white">
      <AuthHeader />

      <div className="flex flex-col lg:flex-row min-h-[calc(100vh-76px)]">
        {/* Left Side - Orange Section */}
        <div className="lg:w-1/2  flex items-center relative overflow-hidden">
          <Image
            src={registerImg}
            alt="logo3"
            width={100}
            height={100}
            className="object-cover h-full w-full  "
          />
        </div>

        {/* Right Side - Sign in/Create Account Section */}
        <div className="lg:w-1/2 bg-white p-8 lg:p-16 flex items-center justify-center">
          <div className="w-full max-w-md">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4 text-center">
              Sign in or Create an account
            </h2>
            <p className="text-gray-600 text-center mb-8">
              Set your location and start ordering from nearest shop close to
              you.
            </p>

            <div className="space-y-4 mb-8">
              <button className="w-full bg-[#EC6B27] hover:bg-orange-600 text-white font-semibold py-4 px-6 rounded-lg transition-colors duration-200" onClick={()=>{
                router.push("/register/vendorpage")
                 
              }}>
                Sign up as a vendor
              </button>

              <button className="w-full bg-gray-300 hover:bg-gray-400 text-gray-700 font-semibold py-4 px-6 rounded-lg transition-colors duration-200" onClick={()=>{
                router.push("/dashboard")
              }}>
                Skip and start shopping
              </button>
            </div>

            <div className="space-y-4 text-center">
              <p className="text-gray-700">
                Already a Customer?{" "}
                <a
                  href="/login"
                  className="text-orange-500 font-semibold hover:text-orange-600"
                >
                  Login
                </a>
              </p>

           
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;