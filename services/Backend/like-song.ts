import { Notification } from "@/Common/notification";
import { BackendConstants } from "@/Common/backend-constants";

export default async function likeSong({
  userId,
  songId,
}: {
  userId: string;
  songId: string;
}) {
  const formData = { userId, songId };

  const res = await fetch(
    `${BackendConstants.API_BASE}${BackendConstants.SONG_LIKE.BY_USER}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    },
  );

  const data = await res.json(); // Parse JSON from server

  if (!res.ok) {
    Notification.error(data?.message || "Something went wrong");
    throw new Error(data?.message || "Error liking song");
  }

  // ✅ Use server message
  Notification.success(data.message);
  return data.liked;
}