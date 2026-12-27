"use client";
import {
  createContext,
  useContext,
  useEffect,
  useState,
  useSyncExternalStore,
  ReactNode,
} from "react";
import { useCurrentPath } from "@/contexts/CurrentPathContext";
import { analyticsCookieNames, cookieDomains } from "@/utils/cookies";

const STORAGE_KEY = "cookie_consent";
const GTM_ID = "GTM-KP7FHG3C";
const GTM_SCRIPT_ID = "gtm-script";
/** Set for the moment of a reload: the visitor asked for the banner before it. */
const ASKED_KEY = "cookie_banner_asked";

interface CookieConsentContextType {
  /**
   * true = accepted, false = rejected, null = not decided yet; undefined on the server
   * and while hydrating, when the decision cannot be known.
   */
  consent: boolean | null | undefined;
  setConsent: (value: boolean) => void;
  /** Forgets the decision, so the banner asks again (withdrawal of a consent). */
  resetConsent: () => void;
  /**
   * How many times the visitor has asked for the banner on this page; 0 when it is there
   * on its own, as on a first visit.
   */
  askedAgain: number;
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

/** The page is about to start anew: it must know that the banner was asked for. */
function rememberAsked() {
  try {
    sessionStorage.setItem(ASKED_KEY, "1");
  } catch {
    // without storage the banner comes back as on a first visit
  }
}

function wasAsked(): boolean {
  try {
    return sessionStorage.getItem(ASKED_KEY) !== null;
  } catch {
    // no storage, or the server
    return false;
  }
}

function forgetAsked() {
  try {
    sessionStorage.removeItem(ASKED_KEY);
  } catch {
    // nothing was stored
  }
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

  const path = useCurrentPath();
  // Asked for before the reload that took the analytics script away: it does not differ
  // from the server HTML, as there is no banner in it before the page is hydrated.
  const [request, setRequest] = useState(() =>
    wasAsked() ? { path, count: 1 } : null,
  );
  useEffect(forgetAsked, []);

  // A request is over with an answer, also one given in another tab, and on another page
  const answered = typeof consent === "boolean";
  if (request && (answered || request.path !== path)) setRequest(null);

  const ask = () =>
    setRequest((current) => ({ path, count: (current?.count ?? 0) + 1 }));

  // Analytics load only with a consent: given now, or stored on an earlier visit.
  // Without one (withdrawn here or in another tab) a script that has run cannot
  // be unloaded: its cookies go and the page starts anew without it.
  useEffect(() => {
    if (consent === true) {
      injectGTM();
    } else if (document.getElementById(GTM_SCRIPT_ID)) {
      removeAnalyticsCookies();
      // Asked for here, the banner moves the page to its end. After a reload the browser
      // would move it back to where it was, sometimes only once the page has loaded; the
      // same address opened anew has no place to return to.
      if (wasAsked()) location.replace(location.pathname + location.search);
      else location.reload();
    }
  }, [consent]);

  const setConsent = (value: boolean) => {
    storeConsent(String(value));
    notifyConsentListeners();
  };

  const resetConsent = () => {
    storeConsent(null);
    if (document.getElementById(GTM_SCRIPT_ID)) rememberAsked();
    else ask();
    removeAnalyticsCookies();
    // the effect above reloads the page when the analytics script has run
    notifyConsentListeners();
  };

  return (
    <CookieConsentContext
      value={{
        consent,
        setConsent,
        resetConsent,
        askedAgain: request?.count ?? 0,
      }}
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
