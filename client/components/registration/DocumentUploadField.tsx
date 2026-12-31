import { useEffect, useState } from "react";
import { REGISTRATION_DOCUMENT_MAX_BYTES, REGISTRATION_DOCUMENT_TYPES, uploadRegistrationDocument } from "@/lib/imagekit-upload";

interface DocumentUploadFieldProps {
  label: string;
  fileName: string;
  value: string;
  onUploaded: (url: string) => void;
  error?: string;
}

export default function DocumentUploadField({ label, fileName, value, onUploaded, error }: DocumentUploadFieldProps) {
  const [uploading, setUploading] = useState(false);
  const [localError, setLocalError] = useState("");
  const [previewUrl, setPreviewUrl] = useState("");

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;

    if (!REGISTRATION_DOCUMENT_TYPES.includes(file.type)) {
      setLocalError("يجب أن يكون الملف بصيغة JPG أو PNG أو WEBP أو PDF.");
      return;
    }
    if (file.size > REGISTRATION_DOCUMENT_MAX_BYTES) {
      setLocalError("حجم الملف يجب ألا يتجاوز 5 ميغابايت.");
      return;
    }

    setLocalError("");
    setUploading(true);
    try {
      const extension = file.name.includes(".") ? file.name.slice(file.name.lastIndexOf(".")) : "";
      const url = await uploadRegistrationDocument(file, `${fileName}-${Date.now()}${extension}`);
      setPreviewUrl(file.type.startsWith("image/") ? URL.createObjectURL(file) : "");
      onUploaded(url);
    } catch (uploadError) {
      setLocalError(uploadError instanceof Error ? uploadError.message : "تعذر رفع الملف.");
    } finally {
      setUploading(false);
    }
  };

  const message = localError || error;

  return (
    <div>
      <p className="block text-sm font-bold text-gray-700 mb-2">
        {label} <span className="text-red-500">*</span>
      </p>
      <label
        className={`flex flex-col items-center justify-center gap-2 border-2 border-dashed rounded-lg p-4 cursor-pointer transition-colors ${
          message ? "border-red-500" : value ? "border-green-500" : "border-gray-300 hover:border-purple-500"
        } ${uploading ? "opacity-60 pointer-events-none" : ""}`}
      >
        {previewUrl && (
          <img src={previewUrl} alt={label} className="max-h-40 rounded object-contain" />
        )}
        <span className="text-sm text-gray-700">
          {uploading ? "جارٍ الرفع..." : value ? "تم رفع الملف، اضغط لتغييره" : "اضغط لاختيار ملف"}
        </span>
        <span className="text-xs text-gray-500">JPG، PNG، WEBP، PDF - حتى 5 ميغابايت</span>
        <input type="file" accept="image/jpeg,image/png,image/webp,application/pdf" className="hidden" onChange={handleFileChange} />
      </label>
      {message && <p className="text-red-500 text-sm mt-1">{message}</p>}
    </div>
  );
}
