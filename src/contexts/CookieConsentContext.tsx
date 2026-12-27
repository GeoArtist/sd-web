"use client";
import {
  createContext,
  useContext,
  useEffect,
  useState,
  useSyncExternalStore,
  ReactNode,
} from "react";
import { analyticsCookieNames, cookieDomains } from "@/utils/cookies";

const STORAGE_KEY = "cookie_consent";
const GTM_ID = "GTM-KP7FHG3C";
const GTM_SCRIPT_ID = "gtm-script";

interface CookieConsentContextType {
  /**
   * true = accepted, false = rejected, null = not decided yet; undefined on the server
   * and while hydrating, when the decision cannot be known.
   */
  consent: boolean | null | undefined;
  setConsent: (value: boolean) => void;
  /** Forgets the decision, so the banner asks again (withdrawal of a consent). */
  resetConsent: () => void;
  /** The banner is there because the visitor asked for it, not on a first visit. */
  askedAgain: boolean;
}

const CookieConsentContext = createContext<
  CookieConsentContextType | undefined
>(undefined);

// The consent lives in localStorage, read through useSyncExternalStore: the server and the hydration render get
// undefined (getServerSnapshot), the next render the stored value, so the markup still matches the server HTML
const consentListeners = new Set<() => void>();

function subscribeConsent(listener: () => void) {
  consentListeners.add(listener);
  // a decision made or withdrawn in another tab (the event fires only there);
  // key null = the whole storage was cleared
  const onStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY || event.key === null) listener();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    consentListeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

function notifyConsentListeners() {
  consentListeners.forEach((listener) => listener());
}

// A browser with site data blocked throws on any access to localStorage. The decision
// then lives in memory, for this visit: the banner still works and the page still loads.
// Only then: with a working storage the copy in memory would outlive a consent
// withdrawn in another tab.
let memoryConsent: string | null = null;

function readStoredConsent(): string | null {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return memoryConsent;
  }
}

function storeConsent(value: string | null) {
  memoryConsent = value;
  try {
    if (value === null) localStorage.removeItem(STORAGE_KEY);
    else localStorage.setItem(STORAGE_KEY, value);
  } catch {
    // kept in memory only
  }
}

function getConsentSnapshot(): boolean | null {
  const stored = readStoredConsent();
  return stored === "true" ? true : stored === "false" ? false : null;
}

function getServerConsentSnapshot() {
  return undefined;
}

/** Loads Google Tag Manager, once. Called only after the visitor has agreed. */
function injectGTM() {
  if (document.getElementById(GTM_SCRIPT_ID)) return;

  const scope = window as typeof window & { dataLayer?: unknown[] };
  scope.dataLayer = scope.dataLayer ?? [];
  scope.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });

  const script = document.createElement("script");
  script.id = GTM_SCRIPT_ID;
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`;
  document.head.appendChild(script);
}

/** Deletes the cookies Google Analytics has set, on the host and its parent domains. */
function removeAnalyticsCookies() {
  for (const name of analyticsCookieNames(document.cookie)) {
    for (const domain of cookieDomains(location.hostname)) {
      document.cookie = `${name}=; Max-Age=0; path=/; domain=${domain}`;
    }
    document.cookie = `${name}=; Max-Age=0; path=/`;
  }
}

export function CookieConsentProvider({ children }: { children: ReactNode }) {
  const consent = useSyncExternalStore<boolean | null | undefined>(
    subscribeConsent,
    getConsentSnapshot,
    getServerConsentSnapshot,
  );

  const [askedAgain, setAskedAgain] = useState(false);

  // Analytics load only with a consent: given now, or stored on an earlier visit.
  // Without one (withdrawn here or in another tab) a script that has run cannot
  // be unloaded: its cookies go and the page starts anew without it.
  useEffect(() => {
    if (consent === true) {
      injectGTM();
    } else if (document.getElementById(GTM_SCRIPT_ID)) {
      removeAnalyticsCookies();
      location.reload();
    }
  }, [consent]);

  const setConsent = (value: boolean) => {
    storeConsent(String(value));
    setAskedAgain(false);
    notifyConsentListeners();
  };

  const resetConsent = () => {
    storeConsent(null);
    setAskedAgain(true);
    removeAnalyticsCookies();
    // the effect above reloads the page when the analytics script has run
    notifyConsentListeners();
  };

  return (
    <CookieConsentContext
      value={{ consent, setConsent, resetConsent, askedAgain }}
    >
      {children}
    </CookieConsentContext>
  );
}

export function useCookieConsent() {
  const context = useContext(CookieConsentContext);
  if (!context)
    throw new Error(
      "useCookieConsent must be used within a CookieConsentProvider",
    );
  return context;
}
