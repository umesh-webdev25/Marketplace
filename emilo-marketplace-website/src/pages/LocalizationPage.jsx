import { useState } from "react";
import { DashboardLayout } from "../components/dashboard/DashboardLayout";
import { ExternalLink, Globe, Save } from "lucide-react";
import { Link } from "react-router-dom";
import { useEffect } from "react";
import { marketplaceSettingsApi } from "../api/marketplaceSettingsApi";

export const LocalizationPage = () => {
  const [isSaving, setIsSaving] = useState(false);
  const [fullSettings, setFullSettings] = useState(null);
  const [locale, setLocale] = useState("en-US");
  const [firstDay, setFirstDay] = useState("Sunday");
  const [currency, setCurrency] = useState("USD");

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const response = await marketplaceSettingsApi.getSettings();
        if (response.status === 'success' && response.data?.settings) {
          const settings = response.data.settings;
          setFullSettings(settings);
          if (settings.localization?.language) setLocale(settings.localization.language);
          if (settings.localization?.currency) setCurrency(settings.localization.currency);
        }
      } catch (err) {
        console.error('Failed to fetch localization settings', err);
      }
    };
    fetchSettings();
  }, []);

  const handleSave = async () => {
    setIsSaving(true);
    try {
      const updatePayload = {
        ...(fullSettings || {}),
        localization: {
          ...(fullSettings?.localization || {}),
          language: locale,
          currency: currency
        }
      };
      await marketplaceSettingsApi.updateSettings(updatePayload);
    } catch (err) {
      console.error('Failed to save localization settings', err);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="p-4 md:p-8 max-w-4xl mx-auto space-y-8">
        {/* Header */}
        <div>
          <p className="text-xs font-bold tracking-wider text-gray-400 uppercase mb-1">
            Build / General
          </p>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
            Localization
          </h1>
          <p className="text-sm text-gray-500 max-w-2xl leading-relaxed">
            Localize your marketplace with locale, currency, and language
            settings.{" "}
            <Link
              to="#"
              className="text-brand-primary hover:text-brand-dark transition-colors inline-flex items-center gap-1"
            >
              Learn more about supported languages and locales{" "}
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>{" "}
            and{" "}
            <Link
              to="#"
              className="text-brand-primary hover:text-brand-dark transition-colors inline-flex items-center gap-1"
            >
              currencies <ExternalLink className="w-3.5 h-3.5" />
            </Link>
            .
          </p>
        </div>

        {/* Content */}
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
          <div className="p-6 md:p-8">
            <h2 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
              <Globe className="w-5 h-5 text-gray-400" /> Localization settings
            </h2>

            <div className="space-y-8">
              {/* Locale */}
              <div>
                <label className="block text-sm font-bold text-gray-900 mb-2">
                  Locale
                </label>
                <select
                  value={locale}
                  onChange={(e) => setLocale(e.target.value)}
                  className="w-full max-w-md px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-brand-primary focus:border-transparent outline-none transition-all mb-3 text-sm text-gray-700"
                >
                  <option value="en-US">English - United States</option>
                  <option value="en-GB">English - United Kingdom</option>
                  <option value="en-IN">English - India</option>
                  <option value="en-AU">English - Australia</option>
                  <option value="en-CA">English - Canada</option>
                  <option value="en-NZ">English - New Zealand</option>
                  <option value="en-SG">English - Singapore</option>
                </select>
                <p className="text-sm text-gray-500 leading-relaxed max-w-3xl">
                  Your marketplace locale determines how currency, date, and
                  time are formatted. The locale doesn't affect the language of
                  the marketplace, but you can{" "}
                  <Link
                    to="#"
                    className="text-brand-primary hover:text-brand-dark transition-colors inline-flex items-center gap-1"
                  >
                    translate your marketplace into any language{" "}
                    <ExternalLink className="w-3 h-3" />
                  </Link>
                  .
                </p>
              </div>

              {/* First day of the week */}
              <div>
                <label className="block text-sm font-bold text-gray-900 mb-3">
                  First day of the week
                </label>
                <div className="flex flex-col gap-3">
                  <label className="flex items-center gap-3 cursor-pointer group">
                    <div
                      className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${firstDay === "Sunday" ? "border-brand-primary" : "border-gray-300 group-hover:border-brand-primary"}`}
                    >
                      {firstDay === "Sunday" && (
                        <div className="w-2.5 h-2.5 rounded-full bg-brand-primary" />
                      )}
                    </div>
                    <input
                      type="radio"
                      name="firstDay"
                      value="Sunday"
                      checked={firstDay === "Sunday"}
                      onChange={(e) => setFirstDay(e.target.value)}
                      className="hidden"
                    />
                    <span className="text-sm text-gray-700 font-medium">
                      Sunday
                    </span>
                  </label>

                  <label className="flex items-center gap-3 cursor-pointer group">
                    <div
                      className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${firstDay === "Monday" ? "border-brand-primary" : "border-gray-300 group-hover:border-brand-primary"}`}
                    >
                      {firstDay === "Monday" && (
                        <div className="w-2.5 h-2.5 rounded-full bg-brand-primary" />
                      )}
                    </div>
                    <input
                      type="radio"
                      name="firstDay"
                      value="Monday"
                      checked={firstDay === "Monday"}
                      onChange={(e) => setFirstDay(e.target.value)}
                      className="hidden"
                    />
                    <span className="text-sm text-gray-700 font-medium">
                      Monday
                    </span>
                  </label>
                </div>
              </div>

              {/* Currency */}
              <div>
                <label className="block text-sm font-bold text-gray-900 mb-2">
                  Currency
                </label>
                <select
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value)}
                  className="w-full max-w-md px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-brand-primary focus:border-transparent outline-none transition-all mb-3 text-sm text-gray-700"
                >
                  <option value="INR">
                    INR – Online payments with Stripe not supported
                  </option>
                  <option value="USD">USD – US Dollar</option>
                  <option value="EUR">EUR – Euro</option>
                  <option value="GBP">GBP – British Pound</option>
                </select>
                <p className="text-sm text-gray-500 leading-relaxed max-w-3xl">
                  Sharetribe's built-in payment system is powered by Stripe and
                  supports over 15 currencies.{" "}
                  <Link
                    to="#"
                    className="text-brand-primary hover:text-brand-dark transition-colors inline-flex items-center gap-1"
                  >
                    Learn which currencies Stripe supports.{" "}
                    <ExternalLink className="w-3 h-3" />
                  </Link>{" "}
                  If you choose a currency that's not supported, you need to use
                  the transaction process type{" "}
                  <Link
                    to="#"
                    className="text-brand-primary hover:text-brand-dark transition-colors inline-flex items-center gap-1"
                  >
                    free messaging <ExternalLink className="w-3 h-3" />
                  </Link>{" "}
                  or{" "}
                  <Link
                    to="#"
                    className="text-brand-primary hover:text-brand-dark transition-colors inline-flex items-center gap-1"
                  >
                    integrate another payment provider{" "}
                    <ExternalLink className="w-3 h-3" />
                  </Link>
                  .
                </p>
              </div>
            </div>
          </div>

          {/* Footer Actions */}
          <div className="bg-gray-50 px-6 py-4 border-t border-gray-200 flex items-center justify-end gap-4">
            <button className="px-5 py-2 text-sm font-bold text-gray-600 hover:text-gray-900 transition-colors">
              Discard
            </button>
            <button
              onClick={handleSave}
              className="flex items-center gap-2 px-6 py-2.5 bg-brand-primary text-white text-sm font-bold rounded-xl shadow-sm hover:bg-brand-primaryHover transition-all disabled:opacity-70 disabled:cursor-not-allowed"
              disabled={isSaving}
            >
              {isSaving ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />{" "}
                  Saving...
                </>
              ) : (
                <>
                  <Save className="w-4 h-4" /> Save changes
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};
