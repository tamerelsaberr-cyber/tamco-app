import { isPiBrowser, initPiSdk } from "../../lib/pi-sdk";

export interface TamcoUser {
  name: string;
  type: "pi" | "external" | "guest";
  identifier?: string;
  contact?: string;
}

export function getSavedUser(): TamcoUser | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem("tamco_user");
    return raw ? (JSON.parse(raw) as TamcoUser) : null;
  } catch {
    return null;
  }
}

export function persistUserSession(userObj: TamcoUser | null): void {
  if (typeof window === "undefined") return;
  try {
    if (userObj) {
      localStorage.setItem("tamco_user", JSON.stringify(userObj));
    } else {
      localStorage.removeItem("tamco_user");
    }
    window.dispatchEvent(new CustomEvent("tamco_auth_change", { detail: userObj }));
  } catch {}
}

export async function authenticateWithPiNetwork(manualUsername: string): Promise<TamcoUser> {
  const manualClean = manualUsername.trim().replace(/^@+/, "");

  if (typeof window !== "undefined" && (isPiBrowser() || (window as any).Pi)) {
    initPiSdk(false);
    const Pi = (window as any).Pi;
    if (Pi && typeof Pi.authenticate === "function") {
      const auth = await Pi.authenticate(["username", "payments"], () => {});
      const sdkUsername = auth?.user?.username || manualClean;
      if (sdkUsername) {
        const clean = sdkUsername.replace(/^@+/, "");
        return { name: `@${clean}`, type: "pi", identifier: clean };
      }
    }
  }

  if (!manualClean) {
    throw new Error("EMPTY_USERNAME");
  }

  return { name: `@${manualClean}`, type: "pi", identifier: manualClean };
}
