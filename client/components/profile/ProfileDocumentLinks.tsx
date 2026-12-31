import type { MemberProfile } from "./types";

interface DocumentLink {
  label: string;
  url: string | null;
}

export default function ProfileDocumentLinks({ profile }: { profile: MemberProfile }) {
  const links: DocumentLink[] = [
    { label: "الوجه الأمامي للبطاقة الوطنية للولي", url: profile.guardian?.id_front_url ?? null },
    { label: "الوجه الخلفي للبطاقة الوطنية للولي", url: profile.guardian?.id_back_url ?? null },
    { label: "توقيع الولي", url: profile.guardian?.signature_url ?? null },
    { label: "صورة العضو", url: profile.documents.member_photo_url },
    { label: "شهادة الميلاد", url: profile.documents.birth_certificate_url },
  ];

  return (
    <div className="bg-white rounded-lg shadow-md p-6 border-r-4 border-purple-600">
      <h3 className="text-lg font-bold text-gray-800 mb-4 pb-2 border-b border-purple-200">الملفات المرفقة</h3>
      <ul className="space-y-3">
        {links.map((link) => (
          <li key={link.label} className="flex items-center justify-between gap-4">
            <span className="text-gray-700">{link.label}</span>
            {link.url ? (
              <a href={link.url} target="_blank" rel="noopener noreferrer" className="text-purple-600 font-bold hover:underline">
                فتح
              </a>
            ) : (
              <span className="text-gray-400 text-sm">غير متوفر</span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
