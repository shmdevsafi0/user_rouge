interface PasswordStrengthIndicatorProps {
  password: string;
  confirmPassword: string;
}

const LEVELS = [
  { label: "ضعيفة جدًا", color: "bg-red-600", textColor: "text-red-600" },
  { label: "ضعيفة", color: "bg-red-400", textColor: "text-red-500" },
  { label: "متوسطة", color: "bg-yellow-400", textColor: "text-yellow-600" },
  { label: "جيدة", color: "bg-green-400", textColor: "text-green-600" },
  { label: "قوية", color: "bg-green-600", textColor: "text-green-700" },
];

export function getPasswordScore(password: string): number {
  if (!password) return 0;
  let score = 0;
  if (password.length >= 8) score++;
  if (password.length >= 12) score++;
  if (/[a-z]/.test(password) && /[A-Z]/.test(password)) score++;
  if (/\d/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;
  return Math.min(score, LEVELS.length - 1);
}

export default function PasswordStrengthIndicator({ password, confirmPassword }: PasswordStrengthIndicatorProps) {
  const score = getPasswordScore(password);
  const level = LEVELS[score];
  const hasPassword = password.length > 0;
  const hasConfirmation = confirmPassword.length > 0;
  const matches = hasConfirmation && password === confirmPassword;

  return (
    <div className="mt-2 space-y-2" dir="rtl">
      {hasPassword && (
        <div>
          <div className="flex gap-1">
            {LEVELS.map((_, index) => (
              <div
                key={index}
                className={`h-1.5 flex-1 rounded-full transition-colors ${
                  index < Math.max(score, 1) ? level.color : "bg-gray-200"
                }`}
              />
            ))}
          </div>
          <p className={`text-xs mt-1 font-bold ${level.textColor}`}>
            مستوى الأمان: {level.label}
          </p>
        </div>
      )}
      {hasConfirmation && (
        <p className={`text-xs font-bold ${matches ? "text-green-600" : "text-red-500"}`}>
          {matches ? "كلمتا المرور متطابقتان" : "كلمتا المرور غير متطابقتين"}
        </p>
      )}
    </div>
  );
}
