import { handleFieldChange } from "@/Common/utils";
import Button from "@/Components/Atoms/Button/Button";
import Input from "@/Components/Atoms/Input/Input";
import EmailInput from "@/Components/Molecules/EmailInput/EmailInput";
import { motion } from "framer-motion";
import { FormEvent, useState } from "react";
import { Notification } from "@/Common/notification";
import loginUser from "@/services/Backend/login";
import { useRouter } from "next/navigation";
import { useDispatch } from "react-redux";
import { loginSuccess } from "@/store/slice/auth-slice";
import Cookies from "js-cookie";

const RegisterCard = ({ onSwitch }: { onSwitch: () => void }) => {
  const [enableErrors, setEnableErrors] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [formData, setFormData] = useState<{ email: string; password: string }>(
    { email: "", password: "" },
  );
  const router = useRouter();
  const dispatch = useDispatch();

  const handleLogin = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setEnableErrors(true);
    setIsLoading(true);
    validateForm();
    try {
      const response = await loginUser(formData.email, formData.password);
      localStorage.setItem("authToken", response.token);
      localStorage.setItem("userInfo", JSON.stringify(response.user));
      Cookies.set("authToken", response.token, { expires: 7, path: "/" });
      dispatch(
        loginSuccess({ user: response.user, authToken: response.token }),
      );
      document.cookie = `authToken=${response.token}; path=/`;
      setTimeout(() => router.push("/"), 1000);
    } finally {
      setIsLoading(false);
    }
  };

  const validateForm = () => {
    const errorMapping: {
      fieldName: keyof typeof formData;
      errorMsg: string;
    }[] = [
      {
        fieldName: "email",
        errorMsg: "Email is required",
      },
      {
        fieldName: "password",
        errorMsg: "Password is required",
      },
    ];
    const errorObject = errorMapping.find((item) => !formData[item.fieldName]);
    if (errorObject) {
      Notification.error(errorObject.errorMsg);
      return true;
    }
  };

  return (
    <motion.form
      onSubmit={handleLogin}
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -40 }}
      transition={{ duration: 0.35, ease: "easeInOut" }}
      className="w-full max-w-[420px] bg-white rounded-xl border border-gray-200 px-8 py-10 shadow-sm"
    >
      <h2 className="text-2xl font-semibold text-center text-[#2d2f6e]">
        Login
      </h2>
      <p className="text-sm text-gray-500 text-center mb-6">
        Start your music journey
      </p>

      <div className="space-y-4">
        <EmailInput
          placeholder="Email"
          type="email"
          hasError={enableErrors && !formData.email}
          value={formData.email}
          onChange={(value) => handleFieldChange("email", value, setFormData)}
        />
        <Input
          placeholder="Password"
          type="password"
          value={formData.password}
          hasError={enableErrors && !formData.password}
          onChange={(value) =>
            handleFieldChange("password", value, setFormData)
          }
        />
      </div>

      <Button className="w-full mt-6" loading={isLoading}>
        Login
      </Button>

      <p className="text-sm text-center text-gray-500 mt-6">
        Don&apos;t have an account?{" "}
        <span
          onClick={onSwitch}
          className="text-blue-600 cursor-pointer hover:underline"
        >
          Register
        </span>
      </p>
    </motion.form>
  );
};

export default RegisterCard;
