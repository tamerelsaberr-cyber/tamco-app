const ATTEMPTS_KEY = "tamco_auth_failed_attempts";
const LOCKOUT_UNTIL_KEY = "tamco_auth_lockout_until";
const LAST_ACTION_TIME_KEY = "tamco_auth_last_timestamp";
const MAX_ATTEMPTS = 4;
const LOCKOUT_DURATION_MS = 15 * 60 * 1000;

export function checkAuthLockout(): { isLocked: boolean; remainingSeconds: number } {
  if (typeof window === "undefined") return { isLocked: false, remainingSeconds: 0 };
  const lockUntil = Number(localStorage.getItem(LOCKOUT_UNTIL_KEY) || "0");
  const now = Date.now();

  if (lockUntil > now) {
    return { isLocked: true, remainingSeconds: Math.ceil((lockUntil - now) / 1000) };
  }
  if (lockUntil > 0) {
    localStorage.removeItem(LOCKOUT_UNTIL_KEY);
    localStorage.removeItem(ATTEMPTS_KEY);
  }
  return { isLocked: false, remainingSeconds: 0 };
}

export function registerFailedLoginAttempt(): { attemptsLeft: number; lockedOutNow: boolean } {
  if (typeof window === "undefined") return { attemptsLeft: MAX_ATTEMPTS, lockedOutNow: false };
  const current = Number(localStorage.getItem(ATTEMPTS_KEY) || "0") + 1;
  localStorage.setItem(LAST_ACTION_TIME_KEY, String(Date.now()));

  if (current >= MAX_ATTEMPTS) {
    localStorage.removeItem("tamco_user_session");
    localStorage.removeItem("tamco_cart");
    localStorage.removeItem("tamco_orders");
    localStorage.setItem(LOCKOUT_UNTIL_KEY, String(Date.now() + LOCKOUT_DURATION_MS));
    localStorage.setItem(ATTEMPTS_KEY, String(MAX_ATTEMPTS));
    return { attemptsLeft: 0, lockedOutNow: true };
  }

  localStorage.setItem(ATTEMPTS_KEY, String(current));
  return { attemptsLeft: MAX_ATTEMPTS - current, lockedOutNow: false };
}

export async function auditLastTwoSecondsAndReset(): Promise<{ passed: boolean; message: string }> {
  if (typeof window === "undefined") return { passed: true, message: "" };

  const lastPrevTimestamp = Number(localStorage.getItem(LAST_ACTION_TIME_KEY) || "0");
  const newPeriodStart = Date.now();

  await new Promise((resolve) => setTimeout(resolve, 1000));

  if (lastPrevTimestamp > 0 && newPeriodStart - lastPrevTimestamp < 2000) {
    return {
      passed: false,
      message: "يرجى الانتظار ثانيتين بين المحاولة السابقة والجديدة لإتمام الفحص الأمني.",
    };
  }

  localStorage.removeItem(ATTEMPTS_KEY);
  localStorage.removeItem(LOCKOUT_UNTIL_KEY);
  localStorage.setItem(LAST_ACTION_TIME_KEY, String(Date.now()));
  return { passed: true, message: "تم التحقق بنجاح." };
}