"use client";
import AuthHeader from "@/_components/authComp/AuthHeader";
import Image from "next/image";
import React, { useEffect } from "react";
import registerImg2 from "@/assets/images/registerImg2.png"; // Import the image file
import CustomInput from "@/customComp/CustomInput";
import { Controller, useForm } from "react-hook-form";
import { useLocationSearch } from "@/lib/hooks/useLocationSearch";
import { useGetLocationDetails } from "@/lib/api/googlePlacesApi/googleQuery";
import { useRouter } from "next/navigation";
import CustomButton from "@/customComp/CustomButton";


const VendorPage = () => {
    const router = useRouter();
  

   const { control, handleSubmit, formState } = useForm();
   const {
     term,
     option,
     city,
     handleLocationChange,
     onOptionSelect,
     getSearchOptionQuery,
   } = useLocationSearch();

   const handleAddressSelect = (
     item: any,
     onChange: (value: string) => void
   ) => {
     onChange(item.description);
     onOptionSelect(item);
   };

   const getLocationData = useGetLocationDetails(city?.place_id);

   console.log("getLocationData", getLocationData?.data);

   useEffect(() => {
     if (city) {
       getLocationData.refetch();
     }
   }, [city]);
  return (
    <div className="min-h-screen bg-white">
      <AuthHeader />

      <div className="flex flex-col lg:flex-row min-h-[calc(100vh-76px)]">
        {/* Left Side - Orange Section */}
        <div className="lg:w-1/2  flex items-center relative overflow-hidden">
          <Image
            src={registerImg2}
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
              Enter your Business Address
            </h2>
            <p className="text-gray-600 text-center mb-8">
              {
                "For the best experience, please select the country you're shopping from."
              }
            </p>

            <div className="space-y-4 mb-8">
              <div className="my-3">
                <Controller
                  control={control}
                  name="address"
                  rules={{
                    required: "Address is required",
                  }}
                  render={({ field: { onChange, value, onBlur } }) => (
                    <div className="relative">
                      <CustomInput
                        primary
                        // label="Address"
                        placeholder="Enter your address"
                        value={term?.description || value}
                        onChangeText={(text?: string) => {
                          const val = text ?? "";
                          onChange(val);
                          handleLocationChange(val);
                        }}
                        onBlur={onBlur}
                      />

                      {term && (
                        <div className="z-50 max-h-60 overflow-y-auto bg-gray-50 w-full rounded-lg mt-2 shadow-lg">
                          {getSearchOptionQuery.isLoading ? (
                            <p className="py-10 text-center">Loading...</p>
                          ) : getSearchOptionQuery.isError ? (
                            <p className="py-10 text-center">
                              Something went wrong
                            </p>
                          ) : (
                            option.map((item: any) => (
                              <button
                                key={item.place_id}
                                className="w-full text-left my-2 px-3 py-2 hover:bg-gray-100 transition-colors"
                                onClick={() =>
                                  handleAddressSelect(item, onChange)
                                }
                              >
                                <span className="">{item.description}</span>
                              </button>
                            ))
                          )}
                        </div>
                      )}
                    </div>
                  )}
                />
              </div>

               <button className="w-full bg-[#EC6B27] hover:bg-orange-600 text-white font-semibold py-4 px-6 rounded-lg transition-colors duration-200" onClick={()=>{
                router.push("/register/sign-up")
              }}>
                Sign up as a vendor
              </button> 
              {/* <CustomButton
                title="Confirm"
                primary
                onPress={() => {
                  router.push("/vendor");
                }}
              /> */}
            </div>

            <div className="space-y-4 text-center">
              {/* <p className="text-gray-700">
                Already a Customer?{" "}
                <a
                  href="#"
                  className="text-orange-500 font-semibold hover:text-orange-600"
                >
                  Login
                </a>
              </p> */}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VendorPage;
