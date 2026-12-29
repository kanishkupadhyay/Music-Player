import { Notification } from "@/Common/notification";
import { ICreateSongForm } from "@/PageViews/CreateSongForm/CreateSongForm.Model";

type UploadSongPayload = Pick<
  ICreateSongForm,
  "title" | "artist" | "genre" | "coverImage" | "audioUrl"
>;

export default async function uploadSong(data: UploadSongPayload) {
  const url = `${process.env.NEXT_PUBLIC_BACKEND_API_URL}/song`;

  if (!data.coverImage || !data.audioUrl) {
    throw new Error("Cover image and audio file are required");
  }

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
