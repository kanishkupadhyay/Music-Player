"use client";
import { useState } from "react";
import { IImageUploaderProps } from "./ImageUploader.Model";
import Image from "next/image";

const ImageUploader = ({
  selectedImage,
  placeholder,
  hasError = false,
  onChange,
}: IImageUploaderProps) => {
  const [imagePreview, setImagePreview] = useState<string | null>(
    selectedImage,
  );

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImagePreview(URL.createObjectURL(file));
    onChange?.(file);
  };

  const handleRemoveImage = (): void => {
    setImagePreview(null);
    onChange?.(null);
  };

  return (
    <div className="flex flex-col items-center gap-4">
      <label
        className={`w-40 h-40 rounded-full border-2 border-dashed flex items-center justify-center overflow-hidden cursor-pointer transition
    ${hasError ? "border-red-500 hover:border-red-500" : "border-gray-300"} 
    hover:border-blue-500`}
      >
        {imagePreview ? (
          <Image
            src={imagePreview as unknown as string}
            width={40}
            height={40}
            alt="Error loading image"
            className="w-full h-full object-cover"
          />
        ) : (
          <span className="text-sm text-gray-400 text-center px-4">
            {placeholder}
          </span>
        )}

        <input
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleImageChange}
        />
      </label>

      <span className="text-sm font-medium text-blue-600">Click to upload</span>
      {imagePreview && (
        <button
          type="button"
          onClick={handleRemoveImage}
          className="text-sm font-medium text-red-600"
        >
          Remove
        </button>
      )}
    </div>
  );
};

export default ImageUploader;
