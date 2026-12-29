import { Notification } from "@/Common/notification";
import { BackendConstants } from "@/Common/backend-constants";
import uploadToCloudinary from "./cloudinary-upload";

interface RegisterPayload {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  countryCode: string;
  phone: string;
  imageUrl: File | null;
}

export default async function registerUser(data: RegisterPayload) {
  const image = data.imageUrl
    ? await uploadToCloudinary(data.imageUrl, "userImage")
    : null;

  const res = await fetch(
    `${BackendConstants.API_BASE}${BackendConstants.USER.REGISTER}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...data,
        imageUrl: image?.secure_url,
      }),
    },
  );

  if (!res.ok) {
    const errorText = await res.text();
    Notification.error(errorText);
    throw new Error(errorText);
  }

  Notification.success("Account Created Successfully!!");
  return true;
}
