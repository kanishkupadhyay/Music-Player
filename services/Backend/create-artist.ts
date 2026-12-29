import { Notification } from "@/Common/notification";
import { BackendConstants } from "@/Common/backend-constants";
import { ICreateArtistForm } from "@/PageViews/CreateArtistForm/CreateArtistForm.Model";
import uploadToCloudinary from "./cloudinary-upload";

interface CreateArtistPayload
  extends Omit<
    ICreateArtistForm,
    "genres" | "instaUsername" | "youtube" | "facebook"
  > {
  createdBy: string;
  genres: string[];
  socialLinks: {
    instagram: { username: string; followersCount: number };
    facebook: string;
    youtube: string;
  };
}

export default async function createArtist(
  data: CreateArtistPayload,
  token: string,
) {
  if (!data.profileImage) {
    throw new Error("Profile image is required");
  }

  const image = await uploadToCloudinary(data.profileImage, "singerImage");

  const res = await fetch(
    `${BackendConstants.API_BASE}${BackendConstants.SINGER.CREATE}`,
    {
      method: "POST",
      body: JSON.stringify({
        ...data,
        profileImage: image.secure_url,
      }),
      headers: {
        authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    },
  );

  if (!res.ok) {
    const errorText = await res.text();
    Notification.error(errorText);
    throw new Error(errorText); // ❌ throw, do NOT catch here
  }

  Notification.success("Artist Created Successfully!!");
  return true; // optional success flag
}
