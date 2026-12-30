"use client";

export type CloudinaryUploadKind =
  | "userImage"
  | "singerImage"
  | "songAudio"
  | "songCover";

interface CloudinaryUploadSignature {
  apiKey: string;
  cloudName: string;
  folder: string;
  resourceType: "image" | "video";
  signature: string;
  timestamp: number;
}

interface CloudinaryUploadResult {
  secure_url: string;
  duration?: number;
}

export default async function uploadToCloudinary(
  file: File,
  kind: CloudinaryUploadKind,
): Promise<CloudinaryUploadResult> {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };
  if (kind !== "userImage") {
    const token = localStorage.getItem("authToken");
    if (token) {
      headers.authorization = `Bearer ${token}`;
    }
  }

  const signatureResponse = await fetch("/api/v1/uploads/signature", {
    method: "POST",
    headers,
    body: JSON.stringify({ kind }),
  });

  if (!signatureResponse.ok) {
    throw new Error(await signatureResponse.text());
  }

  const signature: CloudinaryUploadSignature = await signatureResponse.json();
  const formData = new FormData();
  formData.append("file", file);
  formData.append("api_key", signature.apiKey);
  formData.append("folder", signature.folder);
  formData.append("timestamp", String(signature.timestamp));
  formData.append("signature", signature.signature);

  const uploadResponse = await fetch(
    `https://api.cloudinary.com/v1_1/${signature.cloudName}/${signature.resourceType}/upload`,
    { method: "POST", body: formData },
  );
  if (!uploadResponse.ok) {
    const error = await uploadResponse.json().catch(() => null);
    throw new Error(
      error?.error?.message ?? "Cloudinary upload failed.",
    );
  }

  return uploadResponse.json();
}
