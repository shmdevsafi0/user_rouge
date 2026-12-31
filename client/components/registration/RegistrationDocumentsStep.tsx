import DocumentUploadField from "./DocumentUploadField";
import GuardianIdCheck from "./GuardianIdCheck";

export type RegistrationDocumentKey =
  | "guardianIdFrontFile"
  | "guardianIdBackFile"
  | "memberPhotoFile"
  | "birthCertificateFile";

export const REGISTRATION_DOCUMENTS: { key: RegistrationDocumentKey; label: string }[] = [
  { key: "guardianIdFrontFile", label: "البطاقة الوطنية للولي - الوجه الأمامي" },
  { key: "guardianIdBackFile", label: "البطاقة الوطنية للولي - الوجه الخلفي" },
  { key: "memberPhotoFile", label: "صورة العضو" },
  { key: "birthCertificateFile", label: "مستخرج عقد الازدياد" },
];

interface RegistrationDocumentsStepProps {
  values: Record<RegistrationDocumentKey, File | null>;
  errors: Record<string, string>;
  guardian: { firstName: string; lastName: string; cin: string };
  onSelect: (key: RegistrationDocumentKey, file: File) => void;
  onBack: () => void;
  onNext: () => void;
}

export default function RegistrationDocumentsStep({
  values,
  errors,
  guardian,
  onSelect,
  onBack,
  onNext,
}: RegistrationDocumentsStepProps) {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 space-y-4 border-t-4 border-gradient-to-r from-red-600 to-purple-600">
      <h2 className="text-xl font-bold text-gray-800 mb-4">المستندات المطلوبة</h2>

      <div className="bg-purple-50 p-4 rounded-lg mb-4">
        <p className="text-sm text-gray-700">يرجى اختيار جميع الوثائق التالية (إلزامي). لن يتم رفعها إلا بعد التأكيد النهائي.</p>
      </div>

      {REGISTRATION_DOCUMENTS.map((doc) => (
        <DocumentUploadField
          key={doc.key}
          label={doc.label}
          file={values[doc.key]}
          error={errors[doc.key]}
          onSelect={(file) => onSelect(doc.key, file)}
        />
      ))}

      <GuardianIdCheck
        file={values.guardianIdFrontFile}
        firstName={guardian.firstName}
        lastName={guardian.lastName}
        cin={guardian.cin}
      />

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
