import { Notification } from "@/Common/notification";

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
  const url = `${process.env.NEXT_PUBLIC_BACKEND_API_URL}/user/register`;

  const formData = new FormData();
  formData.append("firstName", data.firstName);
  formData.append("lastName", data.lastName);
  formData.append("email", data.email);
  formData.append("password", data.password);
  formData.append("countryCode", data.countryCode);
  formData.append("phone", data.phone);
  if (data.imageUrl) {
    formData.append("imageUrl", data.imageUrl);
  }

  const res = await fetch(url, { method: "POST", body: formData });

  if (!res.ok) {
    const errorText = await res.text();
    Notification.error(errorText);
    throw new Error(errorText);
  }

  Notification.success("Account Created Successfully!!");
  return true;
}
