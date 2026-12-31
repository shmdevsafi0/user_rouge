import DocumentUploadField from "./DocumentUploadField";

export type RegistrationDocumentKey =
  | "guardianIdFrontUrl"
  | "guardianIdBackUrl"
  | "memberPhotoUrl"
  | "birthCertificateUrl";

export const REGISTRATION_DOCUMENTS: { key: RegistrationDocumentKey; label: string; fileName: string }[] = [
  { key: "guardianIdFrontUrl", label: "البطاقة الوطنية للولي - الوجه الأمامي", fileName: "guardian-id-front" },
  { key: "guardianIdBackUrl", label: "البطاقة الوطنية للولي - الوجه الخلفي", fileName: "guardian-id-back" },
  { key: "memberPhotoUrl", label: "صورة العضو", fileName: "member-photo" },
  { key: "birthCertificateUrl", label: "مستخرج عقد الازدياد", fileName: "birth-certificate" },
];

interface RegistrationDocumentsStepProps {
  values: Record<RegistrationDocumentKey, string>;
  errors: Record<string, string>;
  onUploaded: (key: RegistrationDocumentKey, url: string) => void;
  onBack: () => void;
  onNext: () => void;
}

export default function RegistrationDocumentsStep({
  values,
  errors,
  onUploaded,
  onBack,
  onNext,
}: RegistrationDocumentsStepProps) {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 space-y-4 border-t-4 border-gradient-to-r from-red-600 to-purple-600">
      <h2 className="text-xl font-bold text-gray-800 mb-4">المستندات المطلوبة</h2>

      <div className="bg-purple-50 p-4 rounded-lg mb-4">
        <p className="text-sm text-gray-700">يرجى رفع جميع الوثائق التالية (إلزامي)</p>
      </div>

      {REGISTRATION_DOCUMENTS.map((doc) => (
        <DocumentUploadField
          key={doc.key}
          label={doc.label}
          fileName={doc.fileName}
          value={values[doc.key]}
          error={errors[doc.key]}
          onUploaded={(url) => onUploaded(doc.key, url)}
        />
      ))}

      <div className="flex gap-3 mt-6">
        <button
          type="button"
          onClick={onBack}
          className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 rounded-lg transition-colors"
        >
          السابق
        </button>
        <button
          type="button"
          onClick={onNext}
          className="flex-1 bg-gradient-to-l from-red-600 to-purple-600 hover:from-red-700 hover:to-purple-700 text-white font-bold py-2 rounded-lg transition-all"
        >
          التالي
        </button>
      </div>
    </div>
  );
}
