import { Notification } from "@/Common/notification";

export default async function uploadSong(data) {
  const url = `${process.env.NEXT_PUBLIC_BACKEND_API_URL}/song`;

  const formData = new FormData();
  formData.append("title", data.title);
  formData.append("artist", data.artist);
  formData.append("genre", data.genre);
  formData.append("coverImage", data.coverImage);
  formData.append("audio", data?.audioUrl);

  const res = await fetch(url, { method: "POST", body: formData });

  if (!res.ok) {
    const errorText = await res.text();
    Notification.error(errorText);
    throw new Error(errorText); // ❌ throw, do NOT catch here
  }

  Notification.success("Song Uploaded Successfully!!");
  return true; // optional success flag
}
