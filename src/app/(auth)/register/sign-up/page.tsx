"use client";
import AuthHeader from "@/_components/authComp/AuthHeader";
import Image from "next/image";
import React, { useEffect } from "react";
import registerImg2 from "@/assets/images/registerImg2.png"; // Import the image file
import CustomInput from "@/customComp/CustomInput";
import { Controller, useForm } from "react-hook-form";
import CustomButton from "@/customComp/CustomButton";
import { useRouter } from "next/navigation";
import { Eye, EyeOff } from "lucide-react";
import googleImg from "@/assets/images/Social_icon.png";

const SignUpPage = () => {
  const router = useRouter();

  const [isSecureEntry, setIsSecureEntry] = React.useState(true);
  const [comPassIsSecureEntry, setComPassIsSecureEntry] = React.useState(true);

  const {
    control,
    handleSubmit,
    watch,
    formState: { errors, isValid },
  } = useForm({
    mode: "onChange",
    defaultValues: {
      full_name: "",
      email: "",
      password: "",
      phone_number: "",
      password_confirmation: "",
    },
  });

  const pwd = watch("password");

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
              Choose a password
            </h2>
            <p className="text-gray-600 text-center mb-8">
              Signup with your email and password
            </p>

            <form className="mt-8">
              <Controller
                control={control}
                name="full_name"
                rules={{
                  required: "fullname is required",
                }}
                render={({ field: { onChange, onBlur, value } }) => (
                  <CustomInput
                    primary
                    label="Name *"
                    placeholder="Enter your full name"
                    onChangeText={onChange}
                    onBlur={onBlur}
                    value={value}
                    error={errors.full_name?.message}
                  />
                )}
              />

              <Controller
                control={control}
                name="email"
                rules={{
                  required: "Email is required",
                  pattern: {
                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                    message: "Invalid email address",
                  },
                }}
                render={({ field: { onChange, onBlur, value } }) => (
                  <CustomInput
                    primary
                    label="Email *"
                    placeholder="Enter your email or phone number"
                    // iconPostion="left"
                    onChangeText={onChange}
                    onBlur={onBlur}
                    value={value}
                    error={errors.email?.message}
                  />
                )}
              />

              <Controller
                control={control}
                name="password"
                rules={{
                  required: "passowrd is required",
                  minLength: {
                    value: 8,
                    message: "Password should be at least 8 characters long",
                  },
                  pattern: {
                    value:
                      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[A-Za-z\d@$!%*?&.,]{8,}$/,
                    message:
                      "Password must include uppercase, lowercase, and a number.",
                  },
                }}
                render={({ field: { onChange, onBlur, value } }) => (
                  <CustomInput
                    primary
                    label="Password *"
                    placeholder="Enter your Password"
                    secureTextEntry={isSecureEntry}
                    // iconPostion="left"
                    onChangeText={onChange}
                    onBlur={onBlur}
                    value={value}
                    error={errors.password?.message}
                    rightIcon={
                      <button
                        type="button"
                        onClick={() => setIsSecureEntry(!isSecureEntry)}
                        className="text-gray-500 hover:text-gray-700 transition-colors cursor-pointer"
                        aria-label={
                          isSecureEntry ? "Show password" : "Hide password"
                        }
                      >
                        {isSecureEntry ? (
                          <EyeOff size={20} />
                        ) : (
                          <Eye size={20} />
                        )}
                      </button>
                    }
                  />
                )}
              />

              <Controller
                control={control}
                name="password_confirmation"
                rules={{
                  required: "confirm Password is required",
                  validate: (value) =>
                    value === pwd || "Passwords do not match",
                }}
                render={({ field: { onChange, onBlur, value } }) => (
                  <CustomInput
                    primary
                    label="Re-type password *"
                    placeholder="confirm password"
                    secureTextEntry={comPassIsSecureEntry}
                    onChangeText={onChange}
                    value={value}
                    error={errors.password_confirmation?.message}
                    rightIcon={
                      <button
                        type="button"
                        onClick={() =>
                          setComPassIsSecureEntry(!comPassIsSecureEntry)
                        }
                        className="text-gray-500 hover:text-gray-700 transition-colors cursor-pointer"
                        aria-label={
                          comPassIsSecureEntry
                            ? "Show password"
                            : "Hide password"
                        }
                      >
                        {comPassIsSecureEntry ? (
                          <EyeOff size={20} />
                        ) : (
                          <Eye size={20} />
                        )}
                      </button>
                    }
                  />
                )}
              />

              <div className="mt-4">
                <CustomButton
                  title="Confirm"
                  primary
                  onPress={() => {
                    router.push("/login");
                  }}
                />

               

                <button className="w-full my-2 flex items-center justify-center   font-semibold py-2 px-6 rounded-lg border border-gray-200">
                  <div className="w-4 h-4  rounded-full flex items-center justify-center">
                    <Image
                      src={googleImg}
                      alt="google"
                      width={100}
                      height={100}
                      className="object-cover h-full w-full rounded-full "
                    />
                  </div>
                  <div className=" mx-5">Sign in with Google</div>
                </button>
              </div>
            </form>

            <div className="space-y-4 text-center my-2">
              <p className="text-gray-500 text-xs">
                Already have an account?{" "}
                <a
                  href="/login"
                  className="text-orange-500 font-semibold hover:text-orange-600"
                >
                  Log in
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignUpPage;
