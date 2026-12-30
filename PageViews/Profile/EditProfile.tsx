"use client";

import { FormEvent, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useRouter } from "next/navigation";
import Breadcrumb from "@/Components/Molecules/BreadCrumb/BreadCrumb";
import Button from "@/Components/Atoms/Button/Button";
import Input from "@/Components/Atoms/Input/Input";
import ImageUploader from "@/Components/Organisms/ImageUploader/ImageUploader";
import { Notification } from "@/Common/notification";
import { BackendConstants } from "@/Common/backend-constants";
import uploadToCloudinary from "@/services/Backend/cloudinary-upload";
import { profileUpdated, type AuthUser } from "@/store/slice/auth-slice";
import type { RootState } from "@/store/store";

const EditProfile = () => {
  const user = useSelector((state: RootState) => state.auth.user);
  const dispatch = useDispatch();
  const router = useRouter();

  useEffect(() => {
    if (!localStorage.getItem("authToken")) {
      router.replace("/login");
    }
  }, [router]);

  if (!user) {
    return (
      <div className="mx-auto max-w-3xl px-6 py-12 text-center text-gray-600">
        Loading profile...
      </div>
    );
  }

  return (
    <EditProfileForm
      key={user._id}
      user={user}
      onSaved={(updatedUser) => {
        dispatch(profileUpdated(updatedUser));
        localStorage.setItem("userInfo", JSON.stringify(updatedUser));
        Notification.success("Profile updated successfully.");
        router.push("/profile");
      }}
      onCancel={() => router.push("/profile")}
    />
  );
};

interface EditProfileFormProps {
  user: AuthUser;
  onSaved: (user: AuthUser) => void;
  onCancel: () => void;
}

const EditProfileForm = ({
  user,
  onSaved,
  onCancel,
}: EditProfileFormProps) => {
  const [firstName, setFirstName] = useState(user.firstName ?? "");
  const [lastName, setLastName] = useState(user.lastName ?? "");
  const [profileImage, setProfileImage] = useState<File | null>(null);
  const [imageRemoved, setImageRemoved] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!firstName.trim()) {
      Notification.error("First name is required.");
      return;
    }

    const authToken = localStorage.getItem("authToken");
    if (!authToken) {
      Notification.error("Please log in to update your profile.");
      return;
    }

    setIsSaving(true);
    try {
      let imageUrl = imageRemoved ? "" : (user.imageUrl ?? "");
      if (profileImage) {
        const uploadedImage = await uploadToCloudinary(
          profileImage,
          "userImage",
        );
        imageUrl = uploadedImage.secure_url;
      }

      const response = await fetch(
        `${BackendConstants.API_BASE}${BackendConstants.USER.PROFILE}`,
        {
          method: "PATCH",
          headers: {
            authorization: `Bearer ${authToken}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            firstName: firstName.trim(),
            lastName: lastName.trim(),
            imageUrl,
          }),
        },
      );

      if (!response.ok) {
        throw new Error(await getProfileUpdateError(response));
      }

      const updatedUser = (await response.json()) as AuthUser;
      onSaved({ ...user, ...updatedUser });
    } catch (error) {
      Notification.error(
        error instanceof Error ? error.message : "Could not update profile.",
      );
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <>
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Profile", href: "/profile" },
          { label: "Edit Profile", href: "" },
        ]}
      />
      <div className="mx-auto max-w-4xl px-6 py-8">
        <h1 className="mb-6 text-3xl font-semibold text-[#3a3a70]">
          Edit Profile
        </h1>
        <form
          onSubmit={handleSubmit}
          className="grid gap-8 rounded-xl border border-gray-200 bg-white p-6 shadow-sm md:grid-cols-[220px_1fr] md:p-8"
        >
          <ImageUploader
            selectedImage={user.imageUrl ?? null}
            placeholder="Upload profile photo"
            onChange={(file) => {
              setProfileImage(file);
              setImageRemoved(file === null);
            }}
          />

          <div className="space-y-5">
            <label className="block text-sm font-medium text-gray-700">
              First name
              <Input
                placeholder="First name"
                value={firstName}
                onChange={setFirstName}
              />
            </label>

            <label className="block text-sm font-medium text-gray-700">
              Last name
              <Input
                placeholder="Last name"
                value={lastName}
                onChange={setLastName}
              />
            </label>

            <label className="block text-sm font-medium text-gray-700">
              Email
              <input
                type="email"
                value={user.email ?? ""}
                readOnly
                className="mt-1 w-full rounded-md border border-gray-300 bg-gray-100 px-3 py-2 text-sm text-gray-500"
              />
            </label>

            <div className="flex justify-end gap-3 border-t border-gray-200 pt-5">
              <button
                type="button"
                onClick={onCancel}
                className="rounded-md border border-gray-300 px-5 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-100"
              >
                Cancel
              </button>
              <Button type="submit" loading={isSaving}>
                Save changes
              </Button>
            </div>
          </div>
        </form>
      </div>
    </>
  );
};

async function getProfileUpdateError(response: Response): Promise<string> {
  const contentType = response.headers.get("content-type") ?? "";
  if (contentType.includes("text/html")) {
    return `Profile update failed (${response.status}). Please try again.`;
  }

  if (contentType.includes("application/json")) {
    const body: unknown = await response.json();
    if (
      typeof body === "object" &&
      body !== null &&
      "message" in body &&
      typeof body.message === "string"
    ) {
      return body.message;
    }
    return `Profile update failed (${response.status}).`;
  }

  return (await response.text()) || `Profile update failed (${response.status}).`;
}

export default EditProfile;
