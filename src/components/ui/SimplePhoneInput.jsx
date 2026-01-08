"use client";

import { useState, useEffect, useRef } from "react";
import { ChevronDown } from "lucide-react";

const countryCodes = [
  { code: "+1", country: "US", flag: "🇺🇸", minLength: 10, maxLength: 10 },
  { code: "+1", country: "CA", flag: "🇨🇦", minLength: 10, maxLength: 10 },
  { code: "+44", country: "GB", flag: "🇬🇧", minLength: 10, maxLength: 11 },
  { code: "+33", country: "FR", flag: "🇫🇷", minLength: 9, maxLength: 9 },
  { code: "+91", country: "IN", flag: "🇮🇳", minLength: 10, maxLength: 10 },
  { code: "+61", country: "AU", flag: "🇦🇺", minLength: 9, maxLength: 9 },
  { code: "+880", country: "BD", flag: "🇧🇩", minLength: 10, maxLength: 10 },
  { code: "+45", country: "DK", flag: "🇩🇰", minLength: 8, maxLength: 8 },
  { code: "+351", country: "PT", flag: "🇵🇹", minLength: 9, maxLength: 9 },
  { code: "+352", country: "LU", flag: "🇱🇺", minLength: 9, maxLength: 9 },
  { code: "+353", country: "IE", flag: "🇮🇪", minLength: 9, maxLength: 9 },
  { code: "+354", country: "IS", flag: "🇮🇸", minLength: 7, maxLength: 7 },
  { code: "+355", country: "AL", flag: "🇦🇱", minLength: 9, maxLength: 9 },
  { code: "+356", country: "MT", flag: "🇲🇹", minLength: 8, maxLength: 8 },
  { code: "+357", country: "CY", flag: "🇨🇾", minLength: 8, maxLength: 8 },
  { code: "+358", country: "FI", flag: "🇫🇮", minLength: 9, maxLength: 9 },
  { code: "+359", country: "BG", flag: "🇧🇬", minLength: 9, maxLength: 9 },
  { code: "+36", country: "HU", flag: "🇭🇺", minLength: 9, maxLength: 9 },
  { code: "+370", country: "LT", flag: "🇱🇹", minLength: 8, maxLength: 8 },
  { code: "+371", country: "LV", flag: "🇱🇻", minLength: 8, maxLength: 8 },
  { code: "+372", country: "EE", flag: "🇪🇪", minLength: 8, maxLength: 8 },
  { code: "+373", country: "MD", flag: "🇲🇩", minLength: 8, maxLength: 8 },
  { code: "+374", country: "AM", flag: "🇦🇲", minLength: 8, maxLength: 8 },
  { code: "+375", country: "BY", flag: "🇧🇾", minLength: 9, maxLength: 9 },
  { code: "+376", country: "AD", flag: "🇦🇩", minLength: 6, maxLength: 6 },
  { code: "+377", country: "MC", flag: "🇲🇨", minLength: 8, maxLength: 8 },
  { code: "+378", country: "SM", flag: "🇸🇲", minLength: 10, maxLength: 10 },
  { code: "+379", country: "VA", flag: "🇻🇦", minLength: 10, maxLength: 10 },
  { code: "+40", country: "RO", flag: "🇷🇴", minLength: 9, maxLength: 9 },
  { code: "+41", country: "CH", flag: "🇨🇭", minLength: 9, maxLength: 9 },
  { code: "+420", country: "CZ", flag: "🇨🇿", minLength: 9, maxLength: 9 },
  { code: "+421", country: "SK", flag: "🇸🇰", minLength: 9, maxLength: 9 },
  { code: "+423", country: "LI", flag: "🇱🇮", minLength: 7, maxLength: 7 },
  { code: "+43", country: "AT", flag: "🇦🇹", minLength: 10, maxLength: 11 },
  { code: "+46", country: "SE", flag: "🇸🇪", minLength: 9, maxLength: 9 },
  { code: "+47", country: "NO", flag: "🇳🇴", minLength: 8, maxLength: 8 },
  { code: "+48", country: "PL", flag: "🇵🇱", minLength: 9, maxLength: 9 },
  { code: "+49", country: "DE", flag: "🇩🇪", minLength: 10, maxLength: 12 },
];

const SimplePhoneInput = ({
  value,
  onChange,
  placeholder = "Enter your phone",
  variant = "dark", // "dark" = white text (for dark backgrounds), "light" = dark text (for light backgrounds)
}) => {
  const [selectedCountry, setSelectedCountry] = useState(countryCodes[0]); // Default to US
  const [phoneNumber, setPhoneNumber] = useState("");
  const [isDetectingCountry, setIsDetectingCountry] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Variant-based styles
  const isLight = variant === "light";
  const containerStyles = isLight
    ? "border-2 border-slate-200 bg-white shadow-sm hover:border-blue-300 focus-within:border-blue-400 focus-within:ring-2 focus-within:ring-blue-100"
    : "border-2 border-white/30 bg-white/10 backdrop-blur-sm focus-within:border-white/50 focus-within:bg-white/20";
  const textColor = isLight ? "text-slate-800" : "text-white";
  const placeholderColor = isLight ? "placeholder-slate-400" : "placeholder-white/70";
  const borderColor = isLight ? "border-slate-200" : "border-white/30";
  const iconColor = isLight ? "text-slate-500" : "text-white/70";
  const spinnerBorder = isLight ? "border-slate-400" : "border-white/70";

  // Auto-detect user country calling code by IP - only runs ONCE on mount
  useEffect(() => {
    let isMounted = true;

    const detectCountry = async () => {
      try {
        setIsDetectingCountry(true);
        // Note: ipwho.is API doesn't support CORS from browsers
        // This will fail silently if CORS blocks the request
        const controller = new AbortController();
        let timeoutId = setTimeout(() => controller.abort(), 5000); // 5s timeout

        // Use a try-catch that doesn't log CORS errors
        // CORS errors are expected and should fail silently
        let response;
        try {
          response = await fetch("https://ipwho.is/", {
            signal: controller.signal,
            mode: 'cors',
          });
          clearTimeout(timeoutId);
        } catch (fetchError) {
          clearTimeout(timeoutId);
          // CORS error or network failure - fail silently
          // Don't log to console as this is expected behavior
          return;
        }

        if (!response || !response.ok) {
          return; // Silently fail
        }

        const data = await response.json();

        if (isMounted && data.success) {
          const countryCode = data.calling_code
            ? `+${data.calling_code}`
            : null;

          if (countryCode) {
            const matchedCountry = countryCodes.find(
              (c) => c.code === countryCode
            );
            if (matchedCountry) {
              setSelectedCountry(matchedCountry);
              // Update parent with full phone number
              onChange?.(`${matchedCountry.code} ${phoneNumber}`);
            }
          }
        }
      } catch (error) {
        // Silently fail - country detection is optional
        // CORS errors and network failures are expected in some environments
        // No need to log to console
      } finally {
        if (isMounted) setIsDetectingCountry(false);
      }
    };

    detectCountry();
    return () => {
      isMounted = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Empty dependency array - only run once on mount

  const handleCountrySelect = (country) => {
    setSelectedCountry(country);
    setIsDropdownOpen(false);
    const fullNumber = `${country.code} ${phoneNumber}`;
    onChange?.(fullNumber);
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };

    if (isDropdownOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isDropdownOpen]);

  const handlePhoneChange = (e) => {
    const number = e.target.value.replace(/\D/g, ""); // Remove non-digits
    setPhoneNumber(number);
    const fullNumber = `${selectedCountry.code} ${number}`;
    onChange?.(fullNumber);
  };

  return (
    <div className={`flex rounded-lg transition-all duration-300 ${containerStyles}`}>
      {/* Country Code Dropdown - Custom dropdown to reduce DOM size */}
      <div className="relative flex items-center min-w-0" ref={dropdownRef}>
        <label htmlFor="country-code-select" className="sr-only">Country code</label>
        <button
          id="country-code-select"
          type="button"
          onClick={() => !isDetectingCountry && setIsDropdownOpen(!isDropdownOpen)}
          disabled={isDetectingCountry}
          className={`appearance-none bg-transparent pl-2 pr-5 sm:pr-6 py-1.5 sm:py-2 lg:py-3 border-r ${borderColor} focus:outline-none cursor-pointer disabled:opacity-50 text-xs sm:text-sm md:text-base min-w-[50px] flex items-center gap-0.5 sm:gap-1 ${textColor}`}
          aria-label={`Country code: ${selectedCountry.flag} ${selectedCountry.code}`}
          aria-expanded={isDropdownOpen}
          aria-haspopup="listbox"
        >
          <span>{selectedCountry.flag}</span>
          <span>{selectedCountry.code}</span>
          {isDetectingCountry ? (
            <div className={`w-2.5 h-2.5 sm:w-3 sm:h-3 md:w-4 md:h-4 border-2 ${spinnerBorder} border-t-transparent rounded-full animate-spin absolute right-1 sm:right-2`}></div>
          ) : (
            <ChevronDown className={`w-2.5 h-2.5 sm:w-3 sm:h-3 md:w-4 md:h-4 ${iconColor} absolute right-1 sm:right-2 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} />
          )}
        </button>

        {/* Custom Dropdown - Only rendered when open to reduce DOM size */}
        {isDropdownOpen && !isDetectingCountry && (
          <div
            role="listbox"
            aria-label="Country code selection"
            className="absolute top-full left-0 mt-2 w-48 max-h-60 overflow-y-auto rounded-xl shadow-2xl z-100 bg-white border border-gray-200"
            style={{ boxShadow: '0 10px 40px rgba(0, 0, 0, 0.15)' }}
          >
            {countryCodes.map((country) => (
              <button
                key={`${country.code}-${country.country}`}
                type="button"
                role="option"
                aria-selected={selectedCountry.code === country.code && selectedCountry.country === country.country}
                onClick={() => handleCountrySelect(country)}
                className={`w-full px-4 py-3 text-left hover:bg-blue-50 transition-colors flex items-center gap-3 border-b border-gray-100 last:border-b-0 ${selectedCountry.code === country.code && selectedCountry.country === country.country
                  ? 'bg-blue-100'
                  : ''
                  }`}
              >
                <span className="text-lg">{country.flag}</span>
                <span className="text-gray-800 font-medium text-sm">{country.code}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Phone Number Input */}
      <input
        type="tel"
        value={phoneNumber}
        onChange={handlePhoneChange}
        placeholder={placeholder}
        className={`px-2 sm:px-3 md:px-4 py-1.5 sm:py-2 lg:py-3 bg-transparent focus:outline-none text-xs sm:text-sm md:text-base min-w-0 ${textColor} ${placeholderColor}`}
      />
    </div>
  );
};

export default SimplePhoneInput;
