import { useEffect, useMemo, useState } from "react";
import {
  compareGuardianIdentity,
  recognizeIdCardText,
  type GuardianIdentityInput,
} from "@/lib/id-card-ocr";

interface GuardianIdCheckProps extends GuardianIdentityInput {
  file: File | null;
}

type OcrState =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "pdf" }
  | { status: "error" }
  | { status: "done"; text: string };

function MatchLine({ label, matched }: { label: string; matched: boolean | null }) {
  if (matched === null) return null;
  return (
    <li className={matched ? "text-green-600" : "text-red-500"}>
      {label}: {matched ? "مطابق" : "غير مطابق"}
    </li>
  );
}

export default function GuardianIdCheck({ file, firstName, lastName, cin }: GuardianIdCheckProps) {
  const [ocr, setOcr] = useState<OcrState>({ status: "idle" });

  useEffect(() => {
    if (!file) {
      setOcr({ status: "idle" });
      return;
    }
    if (file.type === "application/pdf") {
      setOcr({ status: "pdf" });
      return;
    }

    let cancelled = false;
    setOcr({ status: "loading" });
    recognizeIdCardText(file)
      .then((text) => {
        if (!cancelled) setOcr({ status: "done", text });
      })
      .catch((error) => {
        console.error("ID card OCR error:", error);
        if (!cancelled) setOcr({ status: "error" });
      });

    return () => {
      cancelled = true;
    };
  }, [file]);

  const match = useMemo(() => {
    if (ocr.status !== "done") return null;
    return compareGuardianIdentity(ocr.text, { firstName, lastName, cin });
  }, [ocr, firstName, lastName, cin]);

  if (ocr.status === "idle") return null;

  if (ocr.status === "loading") {
    return <p className="text-sm text-gray-600">جارٍ قراءة البطاقة للتحقق من البيانات...</p>;
  }

  if (ocr.status === "pdf") {
    return <p className="text-sm text-gray-600">لا يمكن قراءة ملفات PDF تلقائيًا، سيتم التحقق من البيانات يدويًا.</p>;
  }

  if (ocr.status === "error" || !match) {
    return <p className="text-sm text-gray-600">تعذر قراءة البطاقة تلقائيًا، سيتم التحقق من البيانات يدويًا.</p>;
  }

  const allMatch = match.firstName && match.lastName && (match.cin ?? true);

  return (
    <div className={`text-sm rounded-lg p-3 ${allMatch ? "bg-green-50" : "bg-yellow-50"}`}>
      <p className="font-bold text-gray-700 mb-1">
        {allMatch ? "البيانات متطابقة مع البطاقة" : "بعض البيانات لا تتطابق مع البطاقة"}
      </p>
      <ul className="space-y-1">
        <MatchLine label="اسم الولي" matched={match.firstName} />
        <MatchLine label="لقب الولي" matched={match.lastName} />
        <MatchLine label="رقم البطاقة" matched={match.cin} />
      </ul>
      {!allMatch && (
        <p className="text-gray-600 mt-2">
          هذا التحقق إرشادي فقط ولا يمنع التسجيل. تأكد من البيانات أو من وضوح الصورة.
        </p>
      )}
    </div>
  );
}
