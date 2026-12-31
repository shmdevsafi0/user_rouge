import { useState, type FormEvent } from "react";
import { authenticatedFetch } from "@/lib/api";
import type { GuardianDetails, MemberProfile } from "./types";

interface ProfileEditFormProps {
  profile: MemberProfile;
  onSaved: () => void;
  onCancel: () => void;
}

interface FormState {
  first_name: string;
  last_name: string;
  birth_date: string;
  user_phone: string;
  additional_info: string;
  guardian: {
    first_name: string;
    last_name: string;
    relationship: string;
    relationship_other: string;
    cin: string;
  } | null;
}

const toGuardianForm = (guardian: GuardianDetails | null): FormState["guardian"] =>
  guardian
    ? {
        first_name: guardian.first_name,
        last_name: guardian.last_name,
        relationship: guardian.relationship,
        relationship_other: guardian.relationship_other ?? "",
        cin: guardian.cin ?? "",
      }
    : null;

const inputClass =
  "w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500";

export default function ProfileEditForm({ profile, onSaved, onCancel }: ProfileEditFormProps) {
  const [form, setForm] = useState<FormState>({
    first_name: profile.first_name,
    last_name: profile.last_name,
    birth_date: profile.birth_date.slice(0, 10),
    user_phone: profile.user_phone,
    additional_info: profile.additional_info ?? "",
    guardian: toGuardianForm(profile.guardian),
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const updateField = (field: keyof Omit<FormState, "guardian">, value: string) =>
    setForm((current) => ({ ...current, [field]: value }));

  const updateGuardianField = (field: keyof NonNullable<FormState["guardian"]>, value: string) =>
    setForm((current) =>
      current.guardian ? { ...current, guardian: { ...current.guardian, [field]: value } } : current,
    );

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSaving(true);
    setError("");
    try {
      const response = await authenticatedFetch("/api/auth/profile", {
        method: "PATCH",
        body: JSON.stringify(form),
      });
      const data = await response.json().catch(() => null);
      if (!response.ok) {
        setError(data?.error || "تعذر حفظ التغييرات. حاول لاحقا.");
        return;
      }
      onSaved();
    } catch {
      setError("تعذر الاتصال بالخادم. حاول لاحقا.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="bg-white rounded-lg shadow-md p-6 space-y-4">
        <h3 className="text-lg font-bold text-gray-800 pb-2 border-b border-purple-200">المعلومات الشخصية</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <label className="block">
            <span className="text-sm text-gray-600">الاسم</span>
            <input className={inputClass} value={form.first_name} onChange={(e) => updateField("first_name", e.target.value)} required />
          </label>
          <label className="block">
            <span className="text-sm text-gray-600">النسب</span>
            <input className={inputClass} value={form.last_name} onChange={(e) => updateField("last_name", e.target.value)} required />
          </label>
          <label className="block">
            <span className="text-sm text-gray-600">تاريخ الميلاد</span>
            <input type="date" className={inputClass} value={form.birth_date} onChange={(e) => updateField("birth_date", e.target.value)} required />
          </label>
          <label className="block">
            <span className="text-sm text-gray-600">الهاتف</span>
            <input dir="ltr" className={inputClass} value={form.user_phone} onChange={(e) => updateField("user_phone", e.target.value)} required />
          </label>
          <label className="block md:col-span-2">
            <span className="text-sm text-gray-600">ملاحظات إضافية</span>
            <textarea rows={3} className={inputClass} value={form.additional_info} onChange={(e) => updateField("additional_info", e.target.value)} />
          </label>
        </div>
      </div>

      {form.guardian && (
        <div className="bg-white rounded-lg shadow-md p-6 space-y-4">
          <h3 className="text-lg font-bold text-gray-800 pb-2 border-b border-green-200">الولي</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <label className="block">
              <span className="text-sm text-gray-600">اسم الولي</span>
              <input className={inputClass} value={form.guardian.first_name} onChange={(e) => updateGuardianField("first_name", e.target.value)} required />
            </label>
            <label className="block">
              <span className="text-sm text-gray-600">نسب الولي</span>
              <input className={inputClass} value={form.guardian.last_name} onChange={(e) => updateGuardianField("last_name", e.target.value)} required />
            </label>
            <label className="block">
              <span className="text-sm text-gray-600">الصفة</span>
              <select className={inputClass} value={form.guardian.relationship} onChange={(e) => updateGuardianField("relationship", e.target.value)} required>
                <option value="father">أب</option>
                <option value="mother">أم</option>
                <option value="other">آخر</option>
              </select>
            </label>
            {form.guardian.relationship === "other" && (
              <label className="block">
                <span className="text-sm text-gray-600">توضيح الصفة</span>
                <input className={inputClass} value={form.guardian.relationship_other} onChange={(e) => updateGuardianField("relationship_other", e.target.value)} required />
              </label>
            )}
            <label className="block">
              <span className="text-sm text-gray-600">رقم البطاقة الوطنية</span>
              <input dir="ltr" className={inputClass} value={form.guardian.cin} onChange={(e) => updateGuardianField("cin", e.target.value)} />
            </label>
          </div>
        </div>
      )}

      {error && <p className="text-red-600 text-sm font-bold">{error}</p>}

      <div className="flex gap-3 justify-end">
        <button type="button" onClick={onCancel} disabled={saving} className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-100">
          إلغاء
        </button>
        <button type="submit" disabled={saving} className="px-4 py-2 rounded-lg bg-purple-600 text-white font-bold hover:bg-purple-700 disabled:opacity-60">
          {saving ? "جارٍ الحفظ..." : "حفظ التغييرات"}
        </button>
      </div>
    </form>
  );
}
