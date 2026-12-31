import { useEffect, useRef, useState } from "react";
import { apiUrl } from "@/lib/api-config";
import SignaturePad from "./SignaturePad";

interface RegistrationVerificationStepProps {
  email: string;
  pin: string;
  pinError?: string;
  signatureError?: string;
  submitting: boolean;
  onPinChange: (value: string) => void;
  onSignatureChange: (blob: Blob | null) => void;
  onBack: () => void;
}

export default function RegistrationVerificationStep({
  email,
  pin,
  pinError,
  signatureError,
  submitting,
  onPinChange,
  onSignatureChange,
  onBack,
}: RegistrationVerificationStepProps) {
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState("");
  const [sentOnce, setSentOnce] = useState(false);
  const initialRequestRef = useRef(false);

  const requestPin = async () => {
    setSending(true);
    setSendError("");
    try {
      const response = await fetch(apiUrl("/api/auth/registration-pin"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.error || "تعذر إرسال رمز التحقق.");
      setSentOnce(true);
    } catch (error) {
      setSendError(error instanceof Error ? error.message : "تعذر إرسال رمز التحقق.");
    } finally {
      setSending(false);
    }
  };

  useEffect(() => {
    if (initialRequestRef.current) return;
    initialRequestRef.current = true;
    requestPin();
    // Envoi unique à l'arrivée sur l'étape ; le renvoi passe par le bouton.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="bg-white rounded-lg shadow-md p-6 space-y-4 border-t-4 border-gradient-to-r from-red-600 to-purple-600">
      <h2 className="text-xl font-bold text-gray-800 mb-4">التحقق والتوقيع</h2>

      <div className="bg-purple-50 p-4 rounded-lg">
        <p className="text-sm text-gray-700">
          {sentOnce
            ? `أرسلنا رمز التحقق المكوّن من 6 أرقام إلى ${email}. صلاحيته 5 دقائق.`
            : `جارٍ إرسال رمز التحقق إلى ${email}...`}
        </p>
        {sendError && <p className="text-red-500 text-sm mt-2">{sendError}</p>}
        <button
          type="button"
          onClick={requestPin}
          disabled={sending}
          className="text-sm text-purple-600 font-bold hover:text-purple-700 mt-2 disabled:opacity-50"
        >
          إعادة إرسال الرمز
        </button>
      </div>

      <div>
        <label className="block text-sm font-bold text-gray-700 mb-2">
          رمز التحقق من البريد الإلكتروني <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          inputMode="numeric"
          autoComplete="one-time-code"
          value={pin}
          onChange={(e) => onPinChange(e.target.value.replace(/\D/g, "").slice(0, 6))}
          placeholder="000000"
          maxLength={6}
          dir="ltr"
          className={`w-full px-3 py-2 border rounded-lg text-center tracking-[0.5em] text-lg focus:outline-none focus:ring-2 focus:ring-purple-600 ${
            pinError ? "border-red-500" : "border-gray-300"
          }`}
        />
        {pinError && <p className="text-red-500 text-sm mt-1">{pinError}</p>}
      </div>

      <div className="border-t-2 border-purple-200 pt-6">
        <h3 className="text-lg font-bold text-gray-800 mb-2">توقيع الولي</h3>
        <p className="text-sm text-gray-700 mb-4">
          أوقّع بصفتي وليًّا للعضو، وأمنح ابني / ابنتي الإذن بالولوج إلى الكشافة الحسنية.
        </p>
        <SignaturePad onChange={onSignatureChange} error={signatureError} />
      </div>

      <div className="flex gap-3 mt-6">
        <button
          type="button"
          onClick={onBack}
          disabled={submitting}
          className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 rounded-lg transition-colors disabled:opacity-50"
        >
          السابق
        </button>
        <button
          type="submit"
          disabled={submitting}
          className="flex-1 bg-gradient-to-l from-red-600 to-purple-600 hover:from-red-700 hover:to-purple-700 text-white font-bold py-2 rounded-lg transition-all disabled:opacity-60"
        >
          {submitting ? "جارٍ الإنشاء..." : "إنشاء الحساب"}
        </button>
      </div>
    </div>
  );
}
