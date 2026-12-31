import { useEffect, useState } from "react";
import { REGISTRATION_DOCUMENT_MAX_BYTES, REGISTRATION_DOCUMENT_TYPES } from "@/lib/imagekit-upload";

interface DocumentUploadFieldProps {
  label: string;
  file: File | null;
  onSelect: (file: File) => void;
  error?: string;
}

export default function DocumentUploadField({ label, file, onSelect, error }: DocumentUploadFieldProps) {
  const [localError, setLocalError] = useState("");
  const [previewUrl, setPreviewUrl] = useState("");

  useEffect(() => {
    if (!file || !file.type.startsWith("image/")) {
      setPreviewUrl("");
      return;
    }
    const url = URL.createObjectURL(file);
    setPreviewUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
    e.target.value = "";
    if (!selected) return;

    if (!REGISTRATION_DOCUMENT_TYPES.includes(selected.type)) {
      setLocalError("يجب أن يكون الملف بصيغة JPG أو PNG أو WEBP أو PDF.");
      return;
    }
    if (selected.size > REGISTRATION_DOCUMENT_MAX_BYTES) {
      setLocalError("حجم الملف يجب ألا يتجاوز 5 ميغابايت.");
      return;
    }

    setLocalError("");
    onSelect(selected);
  };

  const message = localError || error;

  return (
    <div>
      <p className="block text-sm font-bold text-gray-700 mb-2">
        {label} <span className="text-red-500">*</span>
      </p>
      <label
        className={`flex flex-col items-center justify-center gap-2 border-2 border-dashed rounded-lg p-4 cursor-pointer transition-colors ${
          message ? "border-red-500" : file ? "border-green-500" : "border-gray-300 hover:border-purple-500"
        }`}
      >
        {previewUrl && (
          <img src={previewUrl} alt={label} className="max-h-40 rounded object-contain" />
        )}
        <span className="text-sm text-gray-700">
          {file ? file.name : "اضغط لاختيار ملف"}
        </span>
        <span className="text-xs text-gray-500">
          {file ? "اضغط لتغيير الملف (لن يتم الرفع إلا عند التأكيد النهائي)" : "JPG، PNG، WEBP، PDF - حتى 5 ميغابايت"}
        </span>
        <input type="file" accept="image/jpeg,image/png,image/webp,application/pdf" className="hidden" onChange={handleFileChange} />
      </label>
      {message && <p className="text-red-500 text-sm mt-1">{message}</p>}
    </div>
  );
}
