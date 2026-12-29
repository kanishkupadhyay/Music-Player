import Button from "@/Components/Atoms/Button/Button";
import Input from "@/Components/Atoms/Input/Input";
import { motion } from "framer-motion";
import { User } from "lucide-react";
import ImageUploader from "../ImageUploader/ImageUploader";
import { useEffect, useState } from "react";
import { handleFieldChange } from "@/Common/utils";
import SelectDropdown from "@/Components/Molecules/SelectDropdown/SelectDropdown";
import { ISelectDropdownOption } from "@/Components/Molecules/SelectDropdown/SelectDropdown.Model";
import { getCountryList } from "@/services/Backend/get-country-list";
import { Notification } from "../../../Common/notification";
import EmailInput from "@/Components/Molecules/EmailInput/EmailInput";
import registerUser from "@/services/Backend/register";

const RegisterCard = ({ onSwitch }: { onSwitch: () => void }) => {
  const [formData, setFormData] = useState<{
    imageUrl: File | null;
    firstName: string;
    lastName: string;
    email: string;
    password: string;
    confirmPassword: string;
    countryCode: string;
    phone: string;
  }>({
    imageUrl: null,
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
    countryCode: "6975ac43ea90d52390b0c210",
    phone: "",
  });
  const [countryOptions, setCountryOptions] = useState<ISelectDropdownOption[]>(
    [],
  );
  const [enableErrors, setEnableErrors] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [triggerEmailInternalError, setTriggerEmailInternalError] =
    useState<string>("");
  const [passwordNotMatchingError, setPasswordNotMatchingError] =
    useState<boolean>(false);

  const getCountries = async () => {
    const response = await getCountryList();
    const computedCountryOptions = response.data.map((item) => ({
      ...item,
      id: item._id,
    }));
    setCountryOptions(computedCountryOptions);
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    getCountries();
  }, []);

  const handleImageChange = (event: File | null) => {
    handleFieldChange("imageUrl", event, setFormData);
  };

  const handleRegister = async () => {
    setIsLoading(true);
    setEnableErrors(true);

    const isFormInvalid = validateForm();
    if (isFormInvalid) {
      setIsLoading(false);
      return;
    }
    setTriggerEmailInternalError(`${Math.random}`);
    try {
      const country = countryOptions.find(
        (country) => country.id === formData.countryCode,
      );
      if (!country?.dialCode) {
        Notification.error("Please select a country code.");
        return;
      }

      await registerUser({ ...formData, countryCode: country.dialCode });

      await new Promise((resolve) => setTimeout(resolve, 1000)); // optional delay
      onSwitch();
    } catch (error: any) {
      Notification.error(
        error.message || "Something went wrong while creating the artist.",
      );
    } finally {
      setIsLoading(false); // always reset loading
    }
  };

  const validateForm = () => {
    const errorMapping: {
      fieldName: keyof typeof formData;
      errorMsg: string;
    }[] = [
      {
        fieldName: "firstName",
        errorMsg: "First name is required",
      },
      {
        fieldName: "email",
        errorMsg: "Email is required",
      },
      {
        fieldName: "password",
        errorMsg: "Password is required",
      },
      {
        fieldName: "confirmPassword",
        errorMsg: "Please Confirm your password",
      },
      {
        fieldName: "phone",
        errorMsg: "Phone number is required",
      },
    ];
    const errorObject = errorMapping.find((item) => !formData[item.fieldName]);
    if (errorObject) {
      Notification.error(errorObject.errorMsg);
      return true;
    }
    const isPasswordAndCnfPasswordSame =
      formData.password === formData.confirmPassword;
    setPasswordNotMatchingError(!isPasswordAndCnfPasswordSame);
    if (!isPasswordAndCnfPasswordSame) {
      Notification.error("Password and confirm password must match");
      return true;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -40 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 40 }}
      transition={{ duration: 0.35, ease: "easeInOut" }}
      className="w-full max-w-[620px] bg-white rounded-xl border border-gray-200 px-8 py-10 shadow-sm"
    >
      {/* Icon */}
      <div className="flex justify-center mb-4">
        <div className="w-14 h-14 flex items-center justify-center rounded-full bg-gray-100">
          <User size={26} className="text-gray-600" />
        </div>
      </div>

      {/* Heading */}
      <h2 className="text-2xl font-semibold text-center text-[#2d2f6e]">
        Create Account
      </h2>
      <p className="text-sm text-gray-500 text-center mb-6">
        Start your music journey
      </p>

      {/* Form Fields */}
      <div className="space-y-4">
        <ImageUploader
          onChange={handleImageChange}
          selectedImage={null}
          placeholder="Upload your picture"
        />
        {/* Name */}
        <div className="flex gap-4">
          <Input
            placeholder="First Name"
            hasError={enableErrors && !formData.firstName}
            value={formData.firstName}
            onChange={(value) =>
              handleFieldChange("firstName", value, setFormData)
            }
          />
          <Input
            placeholder="Last Name"
            value={formData.lastName}
            onChange={(value) =>
              handleFieldChange("lastName", value, setFormData)
            }
          />
        </div>

        {/* Email + Password */}
        <EmailInput
          triggerInternalError={triggerEmailInternalError}
          placeholder="Email"
          hasError={enableErrors && !formData.email}
          value={formData.email}
          onChange={(value) => handleFieldChange("email", value, setFormData)}
        />
        <Input
          placeholder="Password"
          type="password"
          hasError={enableErrors && !formData.password}
          value={formData.password}
          onChange={(value) =>
            handleFieldChange("password", value, setFormData)
          }
        />

        <Input
          placeholder="Confirm Password"
          type="password"
          hasError={
            enableErrors &&
            (!formData.confirmPassword || passwordNotMatchingError)
          }
          value={formData.confirmPassword}
          onChange={(value) =>
            handleFieldChange("confirmPassword", value, setFormData)
          }
        />

        {/* Country Code + Phone */}
        <div className="flex gap-4 items-center">
          <SelectDropdown
            options={countryOptions}
            displayKey="dialCode"
            selectedValue={formData.countryCode}
            placeholder={"Select country code"}
            onChange={(event) =>
              handleFieldChange("countryCode", event, setFormData)
            }
          />
          <Input
            placeholder="Phone Number"
            onChange={(value) => handleFieldChange("phone", value, setFormData)}
            value={formData.phone}
            hasError={enableErrors && !formData.phone}
          />
        </div>
      </div>

      {/* Submit */}
      <Button
        className="w-full mt-6"
        onClick={handleRegister}
        loading={isLoading}
      >
        Create Account
      </Button>

      {/* Footer */}
      <p className="text-sm text-center text-gray-500 mt-6">
        Already have an account?{" "}
        <span
          onClick={onSwitch}
          className="text-blue-600 cursor-pointer hover:underline"
        >
          Login
        </span>
      </p>
    </motion.div>
  );
};

export default RegisterCard;
