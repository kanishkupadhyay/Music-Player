import { Notification } from "@/Common/notification";
import { BackendConstants } from "@/Common/backend-constants";

export default async function loginUser(email: string, password: string) {
  const requestBody = { email, password };

  const res = await fetch(
    `${BackendConstants.API_BASE}${BackendConstants.USER.LOGIN}`,
    {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(requestBody),
    },
  );

  if (!res.ok) {
    const errorText = await res.text();
    Notification.error(errorText);
    throw new Error(errorText);
  }

  Notification.success("Logged in Successfully!!");
  return res.json();
}
