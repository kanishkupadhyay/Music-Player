"use client";
import { FormEvent, useState } from "react";
import Input from "@/Components/Atoms/Input/Input";
import Breadcrumb from "@/Components/Molecules/BreadCrumb/BreadCrumb";
import SelectDropdown from "@/Components/Molecules/SelectDropdown/SelectDropdown";
import ImageUploader from "@/Components/Organisms/ImageUploader/ImageUploader";
import Button from "@/Components/Atoms/Button/Button";
import { ICreateSongForm, ICreateSongProps } from "./CreateSongForm.Model";
import uploadSong from "@/services/Backend/upload-song";
import { Routes } from "@/Common/Routes";
import { useRouter } from "next/navigation";
import { Notification } from "@/Common/notification";

const initialFormData: ICreateSongForm = {
  title: "",
  artist: "",
  album: "",
  genre: "",
  audioUrl: null,
  coverImage: null,
  isTrending: false,
  isPopular: false,
  isActive: true,
};

const CreateSongForm = ({ artists }: ICreateSongProps) => {
  const [formData, setFormData] = useState<ICreateSongForm>(initialFormData);
  const [artistOptions, setArtistOptions] = useState(artists);
  const [enableErrors, setEnableErrors] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleChange = (key: string, value: any) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const handleCreateSong = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsLoading(true);
    if (Object.values(formData).some((item) => !item)) {
      setEnableErrors(true);
    }

    const isFormInvalid = validateForm();
    if (isFormInvalid) {
      setIsLoading(false);
      return;
    }
    try {
      await uploadSong({
        ...formData,
        genres: formData.genre.split(",").map((g) => g.trim()),
      });

      await new Promise((resolve) => setTimeout(resolve, 1000)); // optional delay
      router.push(`/${Routes.Artists}`);
    } finally {
      setIsLoading(false); // always reset loading
    }
  };

  const validateForm = () => {
    const errorMapping = [
      {
        fieldName: "title",
        errorMsg: "Title is required",
      },
      {
        fieldName: "artist",
        errorMsg: "Singer name is required",
      },
      {
        fieldName: "audioUrl",
        errorMsg: "Audio is required",
      },
      {
        fieldName: "coverImage",
        errorMsg: "Image is required",
      },
    ];
    const errorObject = errorMapping.find((item) => !formData[item.fieldName]);
    if (errorObject) {
      Notification.error(errorObject.errorMsg);
      return true;
    }
  };

  return (
    <>
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Create Song", href: "" },
        ]}
      />

      <div className="px-10 py-4 max-w-5xl">
        <h1 className="text-3xl font-semibold mb-6 text-[#3a3a70]">
          Create Song
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Left: Cover Image */}
          <ImageUploader
            selectedImage={formData.coverImage}
            placeholder="Upload cover image"
            hasError={enableErrors && !formData.coverImage}
            onChange={(file) => handleChange("coverImage", file)}
          />

          {/* Right: Form */}
          <div className="md:col-span-2">
            <form className="space-y-5" onSubmit={handleCreateSong}>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Song Title
                </label>
                <Input
                  hasError={enableErrors && !formData.title}
                  placeholder="Song title"
                  value={formData.title}
                  onChange={(value) => handleChange("title", value)}
                />
              </div>

              <SelectDropdown
                label="Artist"
                placeholder="Select Artist"
                hasError={enableErrors && !formData.artist}
                options={artistOptions}
                selectedValue={formData.artist}
                onChange={(value) => handleChange("artist", value)}
              />

              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Album
                </label>
                <Input
                  placeholder="Album name"
                  value={formData.album}
                  onChange={(value) => handleChange("album", value)}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Genres
                </label>
                <Input
                  placeholder="Pop, Romantic"
                  value={formData.genre}
                  onChange={(value) => handleChange("genre", value)}
                />
              </div>

              {/* Audio Upload */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Audio File
                </label>
                <input
                  type="file"
                  accept="audio/*"
                  className="block w-full text-sm"
                  onChange={(e) =>
                    handleChange("audioUrl", e.target.files?.[0] || null)
                  }
                />
              </div>

              {/* Flags */}
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={formData.isTrending}
                    onChange={(e) =>
                      handleChange("isTrending", e.target.checked)
                    }
                  />
                  Trending
                </label>

                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={formData.isPopular}
                    onChange={(e) =>
                      handleChange("isPopular", e.target.checked)
                    }
                  />
                  Popular
                </label>

                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={formData.isActive}
                    onChange={(e) => handleChange("isActive", e.target.checked)}
                  />
                  Active
                </label>
              </div>

              <div className="flex justify-end pt-4 border-t">
                <Button loading={isLoading}>Create Song</Button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default CreateSongForm;
