import CustomInput from "@/customComp/CustomInput";
import React from "react";
import { Controller, useForm } from "react-hook-form";
import { Eye, EyeOff } from "lucide-react";
import CustomButton from "@/customComp/CustomButton";

const RegisterComp = ({ registerUser }: any) => {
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
      fullname: "",
      email: "",
      password: "",
      password_confirmation: "",
    },
  });

  const pwd = watch("password");

  const onSubmit = (data: any) => {

    const requestedPayload = {
      fullname: data.fullname,
      email: data.email,
      password: data.password,
      "register-user": true,
    };
    registerUser.mutate(requestedPayload);
    console.log("Form Data:", requestedPayload);
  };

  console.log("registerUser", registerUser);
  return (
    <div>
      <form className="space-y-4">
        <div>
          <Controller
            control={control}
            name="fullname"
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
                error={errors.fullname?.message}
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
                    {isSecureEntry ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                }
              />
            )}
          />
        </div>

        <div>
          <Controller
            control={control}
            name="password_confirmation"
            rules={{
              required: "confirm Password is required",
              validate: (value) => value === pwd || "Passwords do not match",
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
                      comPassIsSecureEntry ? "Show password" : "Hide password"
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
        </div>

        <div>
          <CustomButton
            title="Sign up"
            primary
            loading={registerUser.isPending}
            disabled={!isValid || registerUser.isPending}
            onPress={handleSubmit(onSubmit)}
          />
        </div>
      </form>
    </div>
  );
};

export default RegisterComp;
