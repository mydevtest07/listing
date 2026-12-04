const DEMO_SESSION_KEY = "iinfind-demo-mobile";

export function getDemoUserMobile() {
  return window.localStorage.getItem(DEMO_SESSION_KEY);
}

export function subscribeDemoUserMobile(onChange: () => void) {
  window.addEventListener("iinfind:auth-change", onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener("iinfind:auth-change", onChange);
    window.removeEventListener("storage", onChange);
  };
}

export function saveDemoUserMobile(mobile: string) {
  window.localStorage.setItem(DEMO_SESSION_KEY, mobile);
  window.dispatchEvent(new Event("iinfind:auth-change"));
}

export function clearDemoUserMobile() {
  window.localStorage.removeItem(DEMO_SESSION_KEY);
  window.dispatchEvent(new Event("iinfind:auth-change"));
}
