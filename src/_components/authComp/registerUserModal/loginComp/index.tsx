import CustomInput from "@/customComp/CustomInput";
import React from "react";
import { Controller, useForm } from "react-hook-form";
import { Eye, EyeOff } from "lucide-react";
import CustomButton from "@/customComp/CustomButton";

type FormValues = {
  email: string;
  password: string;
};


const LoginComp = () => {
  const [isSecureEntry, setIsSecureEntry] = React.useState(true);

  const {
    control,
    handleSubmit,
    watch,
    formState: { errors, isValid },
  } = useForm({
    mode: "onChange",
    defaultValues: {
      email: "",
      password: "",
    },
  });

  
  const onSubmit = async (data: FormValues) => {
    console.log("login submit", data);
    // Simulate successful login; integrate with real API when ready
    if (data) {
    console.log("data", data);

    //   userLogin.mutate(data);
    }
  };
  return (
    <div>
      <form  className="space-y-4">
        <div>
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
                label="Email*"
                placeholder="Enter your email"
                // iconPostion="left"
                onChangeText={onChange}
                onBlur={onBlur}
                value={value}
                error={errors.email?.message}
              />
            )}
          />
        </div>

        <div>
          <Controller
            control={control}
            name="password"
            rules={{
              required: "passowrd is required",
              minLength: {
                value: 8,
                message: "Password should be at least 8 characters long",
              },
            }}
            render={({ field: { onChange, onBlur, value } }) => (
              <CustomInput
                primary
                label="Password"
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
                    {isSecureEntry ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                }
              />
            )}
          />
        </div>

        {/* <button
          type="submit"
          className="w-full bg-orange-600 text-white py-3 rounded-lg font-medium hover:bg-orange-700 transition"
        ></button> */}

        <div>
          <CustomButton
            title="Login"
            primary
            // onPress={() => {
            //     router.push("/dashboard");
            // }}
            onPress={handleSubmit(onSubmit)}
          />
        </div>
      </form>
    </div>
  );
};

export default LoginComp;
