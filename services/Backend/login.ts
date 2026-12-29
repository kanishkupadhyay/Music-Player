import { Notification } from "@/Common/notification";

export default async function loginUser(email: string, password: string) {
  const url = `${process.env.NEXT_PUBLIC_BACKEND_API_URL}/user/login`;
  const requestBody = { email, password };

  const res = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json", // <-- ye missing tha
    },
    body: JSON.stringify(requestBody),
  });

  if (!res.ok) {
    const errorText = await res.text();
    Notification.error(errorText);
    throw new Error(errorText);
  }

  Notification.success("Logged in Successfully!!");
  return res.json();
}
