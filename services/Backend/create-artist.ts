import { Notification } from "@/Common/notification";

export default async function createArtist(data, token: string) {
  const url = `${process.env.NEXT_PUBLIC_BACKEND_API_URL}/singer`

  const formData = new FormData();
  formData.append("name", data.name);
  formData.append("stageName", data.stageName);
  formData.append("slug", data.slug);
  formData.append("bio", data.bio);
  formData.append("country", data.country);
  formData.append("genres", JSON.stringify(data.genres));
  formData.append("socialLinks", JSON.stringify(data.socialLinks));
  formData.append("profileImage", data.profileImage);
  formData.append("createdBy", data?.createdBy);

  const res = await fetch(url, {
    method: "POST",
    body: formData,
    headers: { authorization: `Bearer ${token}` },
  });

  if (!res.ok) {
    const errorText = await res.text();
    Notification.error(errorText);
    throw new Error(errorText); // ❌ throw, do NOT catch here
  }

  Notification.success("Artist Created Successfully!!");
  return true; // optional success flag
}
