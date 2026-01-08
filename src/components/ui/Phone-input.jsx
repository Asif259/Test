"use client";

import { useState, useEffect } from "react";
import { ChevronDown, AlertCircle, CheckCircle } from "lucide-react";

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
  { code: "+45", country: "DK", flag: "🇩🇰", minLength: 8, maxLength: 8 },
  { code: "+46", country: "SE", flag: "🇸🇪", minLength: 9, maxLength: 9 },
  { code: "+47", country: "NO", flag: "🇳🇴", minLength: 8, maxLength: 8 },
  { code: "+48", country: "PL", flag: "🇵🇱", minLength: 9, maxLength: 9 },
  { code: "+49", country: "DE", flag: "🇩🇪", minLength: 10, maxLength: 12 },
  { code: "+501", country: "BZ", flag: "🇧🇿", minLength: 7, maxLength: 7 },
  { code: "+502", country: "GT", flag: "🇬🇹", minLength: 8, maxLength: 8 },
  { code: "+503", country: "SV", flag: "🇸🇻", minLength: 8, maxLength: 8 },
  { code: "+504", country: "HN", flag: "🇭🇳", minLength: 8, maxLength: 8 },
  { code: "+505", country: "NI", flag: "🇳🇮", minLength: 8, maxLength: 8 },
  { code: "+506", country: "CR", flag: "🇨🇷", minLength: 8, maxLength: 8 },
  { code: "+507", country: "PA", flag: "🇵🇦", minLength: 8, maxLength: 8 },
  { code: "+508", country: "PM", flag: "🇵🇲", minLength: 6, maxLength: 6 },
  { code: "+509", country: "HT", flag: "🇭🇹", minLength: 8, maxLength: 8 },
  { code: "+51", country: "PE", flag: "🇵🇪", minLength: 9, maxLength: 9 },
  { code: "+52", country: "MX", flag: "🇲🇽", minLength: 10, maxLength: 10 },
  { code: "+53", country: "CU", flag: "🇨🇺", minLength: 8, maxLength: 8 },
  { code: "+54", country: "AR", flag: "🇦🇷", minLength: 10, maxLength: 10 },
  { code: "+55", country: "BR", flag: "🇧🇷", minLength: 10, maxLength: 11 },
];

export default function PhoneInput({
  value = "",
  onChange,
  placeholder = "Enter phone number",
  className = "",
}) {
  const [selectedCountry, setSelectedCountry] = useState(countryCodes[0]);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState("");
  const [isDetectingCountry, setIsDetectingCountry] = useState(true);
  const [isCountryButtonFocused, setIsCountryButtonFocused] = useState(false);
  const [isPhoneInputFocused, setIsPhoneInputFocused] = useState(false);
  const [isValid, setIsValid] = useState(true);
  const [validationMessage, setValidationMessage] = useState("");

  // Validation function
  const validatePhoneNumber = (phoneNum, country) => {
    if (!phoneNum) {
      setIsValid(true);
      setValidationMessage("");
      return true;
    }

    const length = phoneNum.length;
    const minLength = country.minLength;
    const maxLength = country.maxLength;

    if (length < minLength) {
      setIsValid(false);
      setValidationMessage(`Phone number must be at least ${minLength} digits`);
      return false;
    }

    if (length > maxLength) {
      setIsValid(false);
      setValidationMessage(`Phone number must be at most ${maxLength} digits`);
      return false;
    }

    // Basic format validation - check if it starts with valid digits
    if (!/^[1-9]/.test(phoneNum)) {
      setIsValid(false);
      setValidationMessage("Phone number must start with a digit 1-9");
      return false;
    }

    setIsValid(true);
    setValidationMessage("");
    return true;
  };

  // Handle external value changes
  useEffect(() => {
    if (value && value !== `${selectedCountry.code} ${phoneNumber}`) {
      const parts = value.trim().split(/\s+/);
      if (parts.length > 0) {
        const countryCode = parts[0];
        const phoneNum = parts.slice(1).join("");

        const matchedCountry = countryCodes.find((c) => c.code === countryCode);
        if (matchedCountry) {
          setSelectedCountry(matchedCountry);
          setPhoneNumber(phoneNum);
          setIsDetectingCountry(false);
        }
      }
    }
  }, [value, selectedCountry.code, phoneNumber]);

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

  const handlePhoneChange = (e) => {
    const newValue = e.target.value.replace(/[^\d]/g, ""); // Only allow numbers
    setPhoneNumber(newValue);

    // Validate the phone number
    validatePhoneNumber(newValue, selectedCountry);

    if (onChange) {
      onChange(`${selectedCountry.code} ${newValue}`);
    }
  };

  const handleCountrySelect = (country) => {
    setSelectedCountry(country);
    setIsDropdownOpen(false);

    // Re-validate with new country
    validatePhoneNumber(phoneNumber, country);

    if (onChange) {
      onChange(`${country.code} ${phoneNumber}`);
    }
  };

  const getUnifiedBorderClasses = () => {
    const isAnyFocused = isCountryButtonFocused || isPhoneInputFocused;
    if (!isValid && phoneNumber) {
      return "border-red-500";
    }
    return isAnyFocused ? "border-primary" : "border-gray-200";
  };

  const getCountryButtonClasses = () => {
    const baseClasses =
      "bg-white border-2 border-r-0 text-gray-900 transition-all duration-300 group-hover:border-gray-300";
    const focusClasses = "focus:bg-white focus:ring-0 focus:outline-none";
    return `${baseClasses} ${getUnifiedBorderClasses()} ${focusClasses}`;
  };

  const getPhoneInputClasses = () => {
    const baseClasses =
      "bg-white border-2 text-gray-900 transition-all duration-300 group-hover:border-gray-300";
    const focusClasses = "focus:bg-white focus:ring-0 focus:outline-none";
    return `${baseClasses} ${getUnifiedBorderClasses()} ${focusClasses}`;
  };

  const getUnifiedGlowClasses = () => {
    const isAnyFocused = isCountryButtonFocused || isPhoneInputFocused;
    if (!isValid && phoneNumber) {
      return "ring-2 ring-red-500/50 ring-offset-0";
    }
    return isAnyFocused ? "ring-2 ring-primary/50 ring-offset-0" : "";
  };

  return (
    <div className={`relative ${className}`}>
      <div
        className={`flex rounded-lg transition-all duration-300 ${getUnifiedGlowClasses()}`}
      >
        {/* Country Code Dropdown */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            disabled={isDetectingCountry}
            onFocus={() => setIsCountryButtonFocused(true)}
            onBlur={() => setIsCountryButtonFocused(false)}
            className={`w-full h-14 px-2 sm:px-3 xl:px-4 rounded-l-lg border-r-0 flex items-center space-x-1 sm:space-x-2 ${isDetectingCountry ? "opacity-70 cursor-not-allowed" : ""
              } ${getCountryButtonClasses()}`}
          >
            {isDetectingCountry ? (
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 sm:w-4 sm:h-4 xl:w-5 xl:h-5 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
                <span
                  className="text-base xl:text-lg"
                  style={{ fontSize: "clamp(1rem, 2.5vw, 1.125rem)" }}
                >
                  Detecting...
                </span>
              </div>
            ) : (
              <>
                <span className="text-lg sm:text-xl xl:text-2xl">
                  {selectedCountry.flag}
                </span>
                <span
                  className="text-sm sm:text-base xl:text-lg font-medium"
                  style={{ fontSize: "clamp(0.875rem, 2.5vw, 1.125rem)" }}
                >
                  {selectedCountry.code}
                </span>
                <ChevronDown
                  className={`h-3 w-3 sm:h-4 sm:w-4 xl:h-5 xl:w-5 transition-transform ${isDropdownOpen ? "rotate-180" : ""
                    }`}
                />
              </>
            )}
          </button>

          {/* Dropdown Menu */}
          {isDropdownOpen && !isDetectingCountry && (
            <div className="absolute top-full left-0 mt-1 w-56 sm:w-64 xl:w-72 max-h-48 sm:max-h-60 xl:max-h-72 overflow-y-auto rounded-lg shadow-lg z-50 bg-white border-2 border-gray-200 text-gray-900 transition-all duration-300">
              {countryCodes.map((country, index) => (
                <button
                  key={`${country.code}-${country.country}-${index}`}
                  type="button"
                  onClick={() => handleCountrySelect(country)}
                  className={`w-full px-3 sm:px-4 xl:px-5 py-2 sm:py-2 xl:py-3 text-left hover:bg-opacity-10 hover:bg-gray-500 transition-colors flex items-center space-x-2 sm:space-x-3 ${selectedCountry.code === country.code &&
                    selectedCountry.country === country.country
                    ? "bg-primary"
                    : ""
                    }`}
                >
                  <span className="text-lg sm:text-xl xl:text-2xl">
                    {country.flag}
                  </span>
                  <span
                    className="text-sm sm:text-base xl:text-lg font-medium"
                    style={{ fontSize: "clamp(1rem, 2.5vw, 1.125rem)" }}
                  >
                    {country.code}
                  </span>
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
          disabled={isDetectingCountry}
          onFocus={() => setIsPhoneInputFocused(true)}
          onBlur={() => setIsPhoneInputFocused(false)}
          className={`w-full h-14 px-3 py-2.5 pr-2 rounded-r-lg placeholder-gray-400 text-base sm:text-lg ${isDetectingCountry ? "opacity-70 cursor-not-allowed" : ""
            } ${getPhoneInputClasses()}`}
          style={{ fontSize: "clamp(1rem, 2.5vw, 1.125rem)" }}
        />
      </div>

      {/* Overlay to close dropdown */}
      {isDropdownOpen && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setIsDropdownOpen(false)}
        />
      )}

      {/* Validation Message */}
      {!isValid && validationMessage && phoneNumber && (
        <div className="mt-2 text-sm text-red-600 flex items-center">
          <AlertCircle className="w-4 h-4 mr-1" />
          {validationMessage}
        </div>
      )}

      {/* Valid phone number indicator */}
      {isValid &&
        phoneNumber &&
        phoneNumber.length >= selectedCountry.minLength && (
          <div className="mt-2 text-sm text-green-600 flex items-center">
            <CheckCircle className="w-4 h-4 mr-1" />
            Valid phone number
          </div>
        )}
    </div>
  );
}
