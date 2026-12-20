export const pendingUrlKey = "shortivo.pendingUrl";

export function readPendingUrl() {
  try {
    return sessionStorage.getItem(pendingUrlKey) ?? "";
  } catch {
    return "";
  }
}

export function clearPendingUrl() {
  try {
    sessionStorage.removeItem(pendingUrlKey);
  } catch {
    // A blocked storage API must not prevent dashboard access or sign-out.
  }
}
