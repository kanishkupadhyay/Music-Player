import { Notification } from "@/Common/notification";

export default async function likeSong({
  userId,
  songId,
}: {
  userId: string;
  songId: string;
}) {
  const url = `${process.env.NEXT_PUBLIC_BACKEND_API_URL}/song-like`;
  const formData = { userId, songId };

  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(formData),
  });

  const data = await res.json(); // Parse JSON from server

  if (!res.ok) {
    Notification.error(data?.message || "Something went wrong");
    throw new Error(data?.message || "Error liking song");
  }

  // ✅ Use server message
  Notification.success(data.message);
  return data.liked;
}