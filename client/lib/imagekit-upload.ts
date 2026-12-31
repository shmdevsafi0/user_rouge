import { apiUrl } from "@/lib/api-config";

const IMAGEKIT_UPLOAD_URL = "https://upload.imagekit.io/api/v1/files/upload";
export const REGISTRATION_DOCUMENT_TYPES = ["image/jpeg", "image/png", "image/webp", "application/pdf"];
export const REGISTRATION_DOCUMENT_MAX_BYTES = 5 * 1024 * 1024;

interface UploadAuth {
  token: string;
  expire: number;
  signature: string;
}

async function fetchUploadAuth(): Promise<UploadAuth> {
  const response = await fetch(apiUrl("/api/uploads/imagekit-auth"));
  if (!response.ok) throw new Error("تعذر تجهيز رفع الملف.");
  return response.json();
}

export async function uploadRegistrationDocument(file: Blob, fileName: string): Promise<string> {
  const auth = await fetchUploadAuth();

  const form = new FormData();
  form.append("file", file, fileName);
  form.append("fileName", fileName);
  form.append("folder", "/registrations");
  form.append("publicKey", import.meta.env.VITE_IMAGEKIT_PUBLIC_KEY);
  form.append("token", auth.token);
  form.append("expire", String(auth.expire));
  form.append("signature", auth.signature);

  const response = await fetch(IMAGEKIT_UPLOAD_URL, { method: "POST", body: form });
  const data = await response.json().catch(() => null);
  if (!response.ok || !data?.url) throw new Error("تعذر رفع الملف، حاول مرة أخرى.");
  return data.url;
}
