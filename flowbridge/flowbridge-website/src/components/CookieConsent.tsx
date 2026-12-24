import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

export function CookieConsent() {
  const {
    cookiePreferences,
    saveCookiePreferences,
    cookieModalOpen,
    setCookieModalOpen,
  } = useAppContext();

  const [functional, setFunctional] = useState(cookiePreferences.functional);
  const [analytics, setAnalytics] = useState(cookiePreferences.analytics);

  useEffect(() => {
    setFunctional(cookiePreferences.functional);
    setAnalytics(cookiePreferences.analytics);
  }, [cookiePreferences, cookieModalOpen]);

  return (
    <>
      {!cookiePreferences.consentRecorded && (
        <div
          role="region"
          aria-label="Cookie consent"
          className="fixed bottom-3 inset-x-3 z-40 mx-auto max-w-2xl rounded-lg border border-[#E7DBD1] bg-white px-4 py-3 shadow-md"
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs sm:text-[13px] text-[#26201D] leading-snug">
              We use cookies to ensure a secure application experience.
            </p>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => saveCookiePreferences({ functional: true, analytics: true })}
                className="px-3.5 py-1.5 text-xs font-semibold text-white bg-[#C4683F] hover:bg-[#A95430] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Accept
              </button>
              <button
                type="button"
                onClick={() => setCookieModalOpen(true)}
                className="px-3.5 py-1.5 text-xs font-medium text-[#26201D] bg-[#FCF8F4] hover:bg-[#F6ECE4] border border-[#E7DBD1] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Preferences
              </button>
            </div>
          </div>
        </div>
      )}

      {cookieModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1F1A17]/40 px-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cookie-modal-title"
        >
          <div className="w-full max-w-lg rounded-xl border border-[#E7DBD1] bg-white p-6 shadow-lg">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 id="cookie-modal-title" className="text-lg font-semibold text-[#1F1A17]">
                  Cookie Preferences
                </h2>
                <p className="mt-1 text-sm text-[#66584F]">
                  Choose which optional cookie categories FLOWBRIDGE may store in your browser.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setCookieModalOpen(false)}
                className="rounded-md p-1.5 text-[#66584F] hover:bg-[#F6ECE4] hover:text-[#1F1A17] cursor-pointer"
                aria-label="Close cookie preferences"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-6 divide-y divide-[#EFE3D8] border-y border-[#EFE3D8]">
              <div className="flex items-start justify-between gap-4 py-4">
                <div>
                  <p className="text-sm font-semibold text-[#1F1A17]">Strictly Necessary</p>
                  <p className="mt-0.5 text-xs text-[#66584F]">
                    Required for form draft saving, navigation, and remembering your consent choice.
                  </p>
                </div>
                <span className="text-xs font-medium text-[#C4683F] whitespace-nowrap shrink-0">
                  Always active
                </span>
              </div>

              <label className="flex items-start justify-between gap-4 py-4 cursor-pointer">
                <div>
                  <p className="text-sm font-semibold text-[#1F1A17]">Functional Preferences</p>
                  <p className="mt-0.5 text-xs text-[#66584F]">
                    Remembers selected language and dashboard filter preferences between visits.
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={functional}
                  onChange={(e) => setFunctional(e.target.checked)}
                  className="mt-1 h-4 w-4 accent-[#C4683F] rounded cursor-pointer"
                />
              </label>

              <label className="flex items-start justify-between gap-4 py-4 cursor-pointer">
                <div>
                  <p className="text-sm font-semibold text-[#1F1A17]">Analytics (Optional)</p>
                  <p className="mt-0.5 text-xs text-[#66584F]">
                    Aggregated interaction metrics used in production to improve form completion.
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={analytics}
                  onChange={(e) => setAnalytics(e.target.checked)}
                  className="mt-1 h-4 w-4 accent-[#C4683F] rounded cursor-pointer"
                />
              </label>
            </div>

            <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => saveCookiePreferences({ functional: false, analytics: false })}
                className="px-4 py-2 text-sm font-medium text-[#26201D] bg-white border border-[#E7DBD1] hover:bg-[#F6ECE4] rounded-md transition-colors cursor-pointer"
              >
                Necessary Only
              </button>
              <button
                type="button"
                onClick={() => saveCookiePreferences({ functional, analytics })}
                className="px-4 py-2 text-sm font-semibold text-white bg-[#C4683F] hover:bg-[#A95430] rounded-md transition-colors cursor-pointer"
              >
                Save Preferences
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
