import { Notification } from "@/Common/notification";
import { BackendConstants } from "@/Common/backend-constants";
import { ICreateSongForm } from "@/PageViews/CreateSongForm/CreateSongForm.Model";
import uploadToCloudinary from "./cloudinary-upload";

type UploadSongPayload = Pick<
  ICreateSongForm,
  "title" | "artist" | "album" | "genre" | "coverImage" | "audioUrl"
>;

export default async function uploadSong(data: UploadSongPayload) {
  if (!data.coverImage || !data.audioUrl) {
    throw new Error("Cover image and audio file are required");
  }

  const [audio, cover] = await Promise.all([
    uploadToCloudinary(data.audioUrl, "songAudio"),
    uploadToCloudinary(data.coverImage, "songCover"),
  ]);
  const token = localStorage.getItem("authToken");

  const res = await fetch(
    `${BackendConstants.API_BASE}${BackendConstants.SONG.CREATE}`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(token ? { authorization: `Bearer ${token}` } : {}),
      },
      body: JSON.stringify({
        title: data.title,
        artist: data.artist,
        album: data.album,
        genre: data.genre,
        audioUrl: audio.secure_url,
        coverImage: cover.secure_url,
        duration: audio.duration,
      }),
    },
  );

  if (!res.ok) {
    const errorText = await res.text();
    Notification.error(errorText);
    throw new Error(errorText); // ❌ throw, do NOT catch here
  }

  Notification.success("Song Uploaded Successfully!!");
  return true; // optional success flag
}
