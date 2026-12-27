import { useEffect, useRef, useState } from "react";

type RecaptchaApi = {
  ready: (callback: () => void) => void;
  render: (
    container: HTMLElement,
    options: {
      sitekey: string;
      callback: (token: string) => void;
      "expired-callback": () => void;
      "error-callback": () => void;
    }
  ) => number;
  reset: (widgetId?: number) => void;
};

declare global {
  interface Window {
    grecaptcha?: RecaptchaApi;
  }
}

type RecaptchaFieldProps = {
  siteKey: string | undefined;
  resetKey?: number;
  onTokenChange: (token: string | null) => void;
};

let scriptPromise: Promise<void> | undefined;

function loadRecaptchaScript(): Promise<void> {
  if (window.grecaptcha) return Promise.resolve();
  if (scriptPromise) return scriptPromise;

  scriptPromise = new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src =
      "https://www.google.com/recaptcha/api.js?render=explicit";
    script.async = true;
    script.defer = true;
    script.onload = () => resolve();
    script.onerror = () => {
      scriptPromise = undefined;
      reject(new Error("Failed to load Google reCAPTCHA."));
    };
    document.head.appendChild(script);
  });

  return scriptPromise;
}

export default function RecaptchaField({
  siteKey,
  resetKey = 0,
  onTokenChange,
}: RecaptchaFieldProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const widgetIdRef = useRef<number | null>(null);
  const previousResetKeyRef = useRef(resetKey);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!siteKey) return;

    let active = true;
    loadRecaptchaScript()
      .then(() => {
        const recaptcha = window.grecaptcha;
        if (!recaptcha) {
          throw new Error("Google reCAPTCHA did not initialize.");
        }

        recaptcha.ready(() => {
          if (!active || !containerRef.current) return;
          try {
            widgetIdRef.current = recaptcha.render(containerRef.current, {
              sitekey: siteKey,
              callback: (token) => {
                onTokenChange(token);
                setError(null);
              },
              "expired-callback": () => onTokenChange(null),
              "error-callback": () => {
                onTokenChange(null);
                setError("CAPTCHA verification failed. Please try again.");
              },
            });
          } catch (renderError: unknown) {
            console.error(renderError);
            setError("CAPTCHA could not be initialized. Please try again later.");
          }
        });
      })
      .catch((loadError: unknown) => {
        console.error(loadError);
        if (active) {
          setError("CAPTCHA could not be loaded. Please try again later.");
        }
      });

    return () => {
      active = false;
      if (widgetIdRef.current !== null) {
        window.grecaptcha?.reset(widgetIdRef.current);
        widgetIdRef.current = null;
      }
    };
  }, [onTokenChange, siteKey]);

  useEffect(() => {
    if (previousResetKeyRef.current === resetKey) return;
    previousResetKeyRef.current = resetKey;
    if (widgetIdRef.current !== null) {
      window.grecaptcha?.reset(widgetIdRef.current);
      onTokenChange(null);
    }
  }, [onTokenChange, resetKey]);

  if (!siteKey) {
    return (
      <p className="text-sm text-red-400" role="alert">
        CAPTCHA is not configured. Please contact the site owner.
      </p>
    );
  }

  return (
    <div>
      <div ref={containerRef} />
      {error && (
        <p className="mt-2 text-sm text-red-400" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
