"use client";
import { FormEvent, useEffect, useState } from "react";
import { ICreateArtistForm } from "./CreateArtistForm.Model";
import createArtist from "@/services/Backend/create-artist";
import Input from "@/Components/Atoms/Input/Input";
import Breadcrumb from "@/Components/Molecules/BreadCrumb/BreadCrumb";
import { getCountryList } from "@/services/Backend/get-country-list";
import SelectDropdown from "@/Components/Molecules/SelectDropdown/SelectDropdown";
import { ISelectDropdownOption } from "@/Components/Molecules/SelectDropdown/SelectDropdown.Model";
import { socialLinksFields } from "./CreateArtistForm.Data";
import ImageUploader from "@/Components/Organisms/ImageUploader/ImageUploader";
import { Notification } from "@/Common/notification";
import { useRouter } from "next/navigation";
import Button from "@/Components/Atoms/Button/Button";
import { Routes } from "@/Common/Routes";

const initialFormData: ICreateArtistForm = {
  name: "",
  stageName: "",
  bio: "",
  genres: "",
  slug: "",
  country: "",
  instaUsername: "",
  youtube: "",
  facebook: "",
  profileImage: null,
};

const CreateArtistForm = () => {
  const [formData, setFormData] = useState<ICreateArtistForm>(initialFormData);
  const [countryOptions, setCountryOptions] = useState<ISelectDropdownOption[]>(
    [],
  );
  const [enableErrors, setEnableErrors] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const router = useRouter();

  const getCountries = async () => {
    const response = await getCountryList();
    const computedCountryOptions = response.data.map((item) => ({
      ...item,
      id: item._id,
    }));
    setCountryOptions(computedCountryOptions);
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    getCountries();
  }, []);

  const handleFieldChange = (key: string, value: string | File | null) => {
    setFormData((e) => ({
      ...e,
      [key]: value,
    }));
  };

  const handleCreateArtist = async (event: FormEvent<HTMLFormElement>) => {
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
      const userInfo = JSON.parse(localStorage.getItem("userInfo") ?? "");
      const authToken = localStorage.getItem("authToken") ?? '';
      await createArtist({
        ...formData,
        createdBy: userInfo._id,
        genres: formData.genres.split(",").map((g) => g.trim()),
        socialLinks: {
          instagram: {
            username: formData.instaUsername,
            followersCount: 1,
          },
          facebook: formData.facebook,
          youtube: formData.youtube,
        },
      }, authToken);

      await new Promise((resolve) => setTimeout(resolve, 1000)); // optional delay
      router.push(`/${Routes.Artists}`);
    } finally {
      setIsLoading(false); // always reset loading
    }
  };

  const handleImageChange = (event: File | null) => {
    handleFieldChange("profileImage", event);
  };

  const validateForm = () => {
    const errorMapping: {
      fieldName: keyof typeof formData;
      errorMsg: string;
    }[] = [
      {
        fieldName: "profileImage",
        errorMsg: "Profile image is required",
      },
      {
        fieldName: "name",
        errorMsg: "Singer name is required",
      },
      {
        fieldName: "bio",
        errorMsg: "Bio is required",
      },
      {
        fieldName: "slug",
        errorMsg: "Slug is required",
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
          { label: "Create Artists", href: "" },
        ]}
      />
      <div className="px-10 py-4 max-w-5xl">
        <h1 className="text-3xl font-semibold mb-6 text-[#3a3a70]">
          Create Artist
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Left: Profile Image */}
          <ImageUploader
            hasError={enableErrors && Boolean(!formData.profileImage)}
            selectedImage={null}
            placeholder="Upload artist photo"
            onChange={(event) => handleImageChange(event)}
          />

          {/* Right: Form */}
          <div className="md:col-span-2">
            <form className="space-y-5" onSubmit={handleCreateArtist}>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Artist Name
                </label>
                <Input
                  hasError={enableErrors && Boolean(!formData.name)}
                  placeholder="Artist name"
                  value={formData.name}
                  onChange={(value) => handleFieldChange("name", value)}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Stage Name
                </label>
                <Input
                  placeholder="Stage Name"
                  hasError={enableErrors && Boolean(!formData.stageName)}
                  value={formData.stageName}
                  onChange={(value) => handleFieldChange("stageName", value)}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Bio
                </label>
                <Input
                  placeholder="Bio"
                  useTextArea={true}
                  hasError={enableErrors && Boolean(!formData.bio)}
                  value={formData.bio}
                  onChange={(value) => handleFieldChange("bio", value)}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Genres
                  </label>
                  <Input
                    placeholder="Pop, Punjabi"
                    value={formData.genres}
                    onChange={(value) => handleFieldChange("genres", value)}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Slug
                  </label>
                  <Input
                    placeholder="Slug"
                    hasError={enableErrors && Boolean(!formData.slug)}
                    value={formData.slug}
                    onChange={(value) => handleFieldChange("slug", value)}
                  />
                </div>

                <SelectDropdown
                  options={countryOptions}
                  selectedValue={formData.country}
                  onChange={(value) => handleFieldChange("country", value)}
                  label={"Country"}
                  placeholder={"Select Country"}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Social Links
                </label>
                <div className="space-y-3">
                  {socialLinksFields.map((item, index) => (
                    <Input
                      key={`${item.placeholder}-${index}`}
                      placeholder={item.placeholder}
                      hasError={
                        "errorConfig" in item &&
                        item.errorConfig &&
                        enableErrors &&
                        Boolean(!formData[item.value])
                      }
                      value={formData[item.value]}
                      type={item.type}
                      onChange={(value) => handleFieldChange(item.value, value)}
                    />
                  ))}
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t">
                <Button loading={isLoading}> Create Artist</Button>
                {/* <button
                  type="submit"
                  className="px-5 py-2 text-sm rounded-md bg-blue-600 text-white hover:bg-blue-700"
                >
                  Create Artist
                </button> */}
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default CreateArtistForm;
