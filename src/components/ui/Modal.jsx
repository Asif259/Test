import React, { useEffect, useState } from "react";
import {
  X,
  Loader2,
  CheckCircle,
  AlertCircle,
  Clock,
  Globe,
  Upload,
} from "lucide-react";

const Modal = ({
  isOpen,
  onClose,
  title,
  children,
  confirmText = "Confirm",
  cancelText = "Cancel",
  onConfirm,
  showConfirmButton = true,
  showCancelButton = true,
  width = "500px",
  isLoading = false,
  type = "default", // "default", "success", "error", "warning", "info"
  icon,
  overlayBlur = true,
  animationType = "scale", // "scale", "slide-up", "slide-down", "fade"
  customHeader,
  showCloseButton = true,
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setIsMounted(true);
      // Small delay to trigger animation
      setTimeout(() => setIsVisible(true), 10);
    } else {
      setIsVisible(false);
      // Wait for animation to complete before unmounting
      setTimeout(() => setIsMounted(false), 300);
    }
  }, [isOpen]);

  if (!isMounted) return null;

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget && !isLoading) {
      onClose();
    }
  };

  const handleConfirm = () => {
    if (onConfirm && !isLoading) {
      onConfirm();
    }
  };

  const getIcon = () => {
    if (icon) return icon;
    switch (type) {
      case "success":
        return <CheckCircle className="w-6 h-6 text-green-500" />;
      case "error":
        return <AlertCircle className="w-6 h-6 text-red-500" />;
      case "warning":
        return <AlertCircle className="w-6 h-6 text-yellow-500" />;
      case "info":
        return <Globe className="w-6 h-6 text-blue-500" />;
      default:
        return null;
    }
  };

  const getModalColor = () => {
    switch (type) {
      case "success":
        return "border-green-200";
      case "error":
        return "border-red-200";
      case "warning":
        return "border-yellow-200";
      case "info":
        return "border-blue-200";
      default:
        return "border-gray-200";
    }
  };

  const getButtonColor = () => {
    // Use primary color for all modal buttons
    return "bg-primary hover:bg-primary-light text-white";
  };

  const getAnimationClass = () => {
    const baseAnimation = "transform transition-all duration-300 ease-out";

    if (!isVisible) {
      switch (animationType) {
        case "scale":
          return `${baseAnimation} scale-95 opacity-0`;
        case "slide-up":
          return `${baseAnimation} translate-y-8 opacity-0`;
        case "slide-down":
          return `${baseAnimation} -translate-y-8 opacity-0`;
        case "fade":
          return `${baseAnimation} opacity-0`;
        default:
          return `${baseAnimation} scale-95 opacity-0`;
      }
    }

    switch (animationType) {
      case "scale":
        return `${baseAnimation} scale-100 opacity-100`;
      case "slide-up":
        return `${baseAnimation} translate-y-0 opacity-100`;
      case "slide-down":
        return `${baseAnimation} translate-y-0 opacity-100`;
      case "fade":
        return `${baseAnimation} opacity-100`;
      default:
        return `${baseAnimation} scale-100 opacity-100`;
    }
  };

  const getOverlayClass = () => {
    const baseClass = "fixed inset-0 z-50 flex items-center justify-center p-4";
    const blurClass = overlayBlur ? "backdrop-blur-sm" : "";
    const animationClass = isVisible ? "opacity-100" : "opacity-0";

    return `${baseClass} ${blurClass} ${animationClass} transition-opacity duration-300`;
  };

  return (
    <div className={getOverlayClass()} onClick={handleBackdropClick}>
      {/* Animated Backdrop */}
      <div
        className="absolute inset-0 bg-black bg-opacity-40 transition-opacity duration-300"
        style={{
          background:
            "radial-gradient(circle at center, rgba(0,0,0,0.4) 0%, rgba(0,0,0,0.6) 100%)",
        }}
      />

      {/* Modal Container */}
      <div
        className={`
          relative bg-white rounded-2xl shadow-2xl mx-auto
          border-2 ${getModalColor()}
          ${getAnimationClass()}
        `}
        style={{
          width,
          maxWidth: width,
          background: "linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)",
          boxShadow:
            "0 25px 50px -12px rgba(0, 0, 0, 0.25), 0 0 0 1px rgba(255, 255, 255, 0.1)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="relative px-6 py-5 border-b border-gray-100">
          {/* Background pattern */}
          <div className="absolute inset-0 rounded-t-2xl bg-gradient-to-r from-gray-50 to-white opacity-50"></div>

          <div className="relative flex items-center justify-between">
            <div className="flex items-center space-x-3">
              {getIcon() && <div className="flex-shrink-0">{getIcon()}</div>}
              <div>
                <h2 className="text-xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
                  {title}
                </h2>
                {customHeader && (
                  <div className="mt-1 text-sm text-gray-600">
                    {customHeader}
                  </div>
                )}
              </div>
            </div>

            {showCloseButton && (
              <button
                onClick={onClose}
                disabled={isLoading}
                className="
                  p-2 rounded-full transition-all duration-200
                  hover:bg-gray-100 hover:scale-110 active:scale-95
                  disabled:opacity-50 disabled:cursor-not-allowed
                  group
                "
              >
                <X className="w-5 h-5 text-gray-500 group-hover:text-gray-700 transition-colors" />
              </button>
            )}
          </div>
        </div>

        {/* Content */}
        <div className="px-6 py-6 max-h-[70vh] overflow-y-auto" style={{ minWidth: '100%' }}>
          <div className="space-y-4" style={{ minWidth: '100%' }}>{children}</div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-gray-100 bg-gradient-to-b from-gray-50 to-white rounded-b-2xl">
          <div className="flex justify-end space-x-3">
            {showCancelButton && (
              <button
                onClick={onClose}
                disabled={isLoading}
                className="
                  px-6 py-2.5 text-sm font-medium rounded-lg transition-all duration-200
                  border-2 border-gray-300 text-gray-700 hover:border-gray-400 hover:text-gray-900
                  hover:shadow-md active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed
                  transform hover:-translate-y-0.5
                "
              >
                {cancelText}
              </button>
            )}

            {showConfirmButton && (
              <button
                onClick={handleConfirm}
                disabled={isLoading}
                className={`
                  px-6 py-2.5 text-sm font-medium text-white rounded-lg transition-all duration-200
                  ${getButtonColor()} shadow-lg hover:shadow-xl
                  transform hover:-translate-y-0.5 active:scale-95
                  disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none
                  relative overflow-hidden group
                `}
              >
                {/* Animated background */}
                <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity duration-200"></div>

                {/* Button content */}
                <span className="relative flex items-center justify-center space-x-2">
                  {isLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Loading...</span>
                    </>
                  ) : (
                    confirmText
                  )}
                </span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// Specialized modal components for different use cases
export const TimezoneModal = ({ isOpen, onClose, timezoneModal, onSubmit }) => (
  <Modal
    isOpen={isOpen}
    onClose={onClose}
    title="Update Timezone"
    confirmText={timezoneModal.isLoading ? "Updating..." : "Update Timezone"}
    onConfirm={onSubmit}
    showCancelButton={!timezoneModal.isLoading}
    isLoading={timezoneModal.isLoading}
    type="info"
    animationType="scale"
    overlayBlur={true}
    customHeader="Select your preferred timezone"
    icon={<Globe className="w-6 h-6 text-blue-500" />}
    width="480px"
  >
    <div className="space-y-4">
      <div className="modal-input-group">
        <label className="modal-label flex items-center space-x-2">
          <Clock className="w-4 h-4 text-gray-500" />
          <span>Select Timezone *</span>
        </label>
        <select
          value={timezoneModal.formData.timezone || ""}
          onChange={(e) =>
            timezoneModal.updateFormData("timezone", e.target.value)
          }
          disabled={timezoneModal.isLoading}
          className="
            w-full p-3 border-2 border-gray-200 rounded-xl transition-all duration-200
            focus:border-purple-500 focus:ring-2 focus:ring-purple-200 focus:outline-none
            hover:border-gray-300 disabled:opacity-50 disabled:cursor-not-allowed
            bg-white shadow-sm
          "
        >
          <option value="">Choose your timezone...</option>
          <option value="UTC">UTC (Coordinated Universal Time)</option>
          
          {/* Americas */}
          <option value="America/New_York">Eastern Time (ET)</option>
          <option value="America/Chicago">Central Time (CT)</option>
          <option value="America/Denver">Mountain Time (MT)</option>
          <option value="America/Los_Angeles">Pacific Time (PT)</option>
          
          {/* Europe - Winter Time (CET/EET) */}
          <optgroup label="Europe - Winter Time">
            <option value="Europe/London">London (GMT)</option>
            <option value="Europe/Dublin">Dublin (GMT)</option>
            <option value="Europe/Lisbon">Lisbon (WET)</option>
            <option value="Europe/Paris">Paris (CET)</option>
            <option value="Europe/Berlin">Berlin (CET)</option>
            <option value="Europe/Rome">Rome (CET)</option>
            <option value="Europe/Madrid">Madrid (CET)</option>
            <option value="Europe/Amsterdam">Amsterdam (CET)</option>
            <option value="Europe/Brussels">Brussels (CET)</option>
            <option value="Europe/Vienna">Vienna (CET)</option>
            <option value="Europe/Zurich">Zurich (CET)</option>
            <option value="Europe/Prague">Prague (CET)</option>
            <option value="Europe/Warsaw">Warsaw (CET)</option>
            <option value="Europe/Stockholm">Stockholm (CET)</option>
            <option value="Europe/Oslo">Oslo (CET)</option>
            <option value="Europe/Copenhagen">Copenhagen (CET)</option>
            <option value="Europe/Helsinki">Helsinki (EET)</option>
            <option value="Europe/Athens">Athens (EET)</option>
            <option value="Europe/Bucharest">Bucharest (EET)</option>
            <option value="Europe/Sofia">Sofia (EET)</option>
            <option value="Europe/Kiev">Kiev (EET)</option>
            <option value="Europe/Moscow">Moscow (MSK)</option>
          </optgroup>
          
          {/* Europe - Summer Time (CEST/EEST) */}
          <optgroup label="Europe - Summer Time">
            <option value="Europe/London">London (BST)</option>
            <option value="Europe/Dublin">Dublin (IST)</option>
            <option value="Europe/Lisbon">Lisbon (WEST)</option>
            <option value="Europe/Paris">Paris (CEST)</option>
            <option value="Europe/Berlin">Berlin (CEST)</option>
            <option value="Europe/Rome">Rome (CEST)</option>
            <option value="Europe/Madrid">Madrid (CEST)</option>
            <option value="Europe/Amsterdam">Amsterdam (CEST)</option>
            <option value="Europe/Brussels">Brussels (CEST)</option>
            <option value="Europe/Vienna">Vienna (CEST)</option>
            <option value="Europe/Zurich">Zurich (CEST)</option>
            <option value="Europe/Prague">Prague (CEST)</option>
            <option value="Europe/Warsaw">Warsaw (CEST)</option>
            <option value="Europe/Stockholm">Stockholm (CEST)</option>
            <option value="Europe/Oslo">Oslo (CEST)</option>
            <option value="Europe/Copenhagen">Copenhagen (CEST)</option>
            <option value="Europe/Helsinki">Helsinki (EEST)</option>
            <option value="Europe/Athens">Athens (EEST)</option>
            <option value="Europe/Bucharest">Bucharest (EEST)</option>
            <option value="Europe/Sofia">Sofia (EEST)</option>
            <option value="Europe/Kiev">Kiev (EEST)</option>
          </optgroup>
          
          {/* Asia */}
          <optgroup label="Asia">
            <option value="Asia/Dubai">Dubai (GST)</option>
            <option value="Asia/Kolkata">India (IST)</option>
            <option value="Asia/Singapore">Singapore (SGT)</option>
            <option value="Asia/Tokyo">Tokyo (JST)</option>
          </optgroup>
          
          {/* Australia */}
          <optgroup label="Australia">
            <option value="Australia/Sydney">Sydney (AEST)</option>
          </optgroup>
        </select>

        {timezoneModal.errors.timezone && (
          <div className="mt-2 p-2 bg-red-50 border border-red-200 rounded-lg">
            <div className="flex items-center space-x-2 text-red-700 text-sm">
              <AlertCircle className="w-4 h-4" />
              <span>{timezoneModal.errors.timezone}</span>
            </div>
          </div>
        )}

        {timezoneModal.formData.timezone && (
          <div className="mt-2 p-2 bg-blue-50 border border-blue-200 rounded-lg">
            <div className="flex items-center space-x-2 text-blue-700 text-sm">
              <CheckCircle className="w-4 h-4" />
              <span>Selected: {timezoneModal.formData.timezone}</span>
            </div>
          </div>
        )}

        {!timezoneModal.formData.timezone && (
          <div className="mt-2 p-2 bg-gray-50 border border-gray-200 rounded-lg">
            <div className="flex items-center space-x-2 text-gray-600 text-sm">
              <Clock className="w-4 h-4" />
              <span>Current timezone will be displayed here</span>
            </div>
          </div>
        )}
      </div>

      <div className="p-3 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl border border-blue-100">
        <p className="text-sm text-gray-600">
          <strong>Tip:</strong> This will affect how class times are displayed
          in your dashboard.
        </p>
      </div>
    </div>
  </Modal>
);

export const UploadModal = ({ isOpen, onClose, uploadModal, onSubmit }) => (
  <Modal
    isOpen={isOpen}
    onClose={onClose}
    title="Upload Profile Picture"
    confirmText={uploadModal.isLoading ? "Uploading..." : "Upload Image"}
    onConfirm={onSubmit}
    showCancelButton={!uploadModal.isLoading}
    isLoading={uploadModal.isLoading}
    type="default"
    animationType="slide-up"
    overlayBlur={true}
    icon={<Upload className="w-6 h-6 text-purple-500" />}
    width="500px"
  >
    {/* Similar specialized content for upload modal */}
    <div>Upload form content here...</div>
  </Modal>
);

// Form modal hook for managing modal state
export const useFormModal = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({});
  const [errors, setErrors] = useState({});

  const openModal = (initialData = {}) => {
    setIsOpen(true);
    if (Object.keys(initialData).length > 0) {
      setFormData(initialData);
    }
  };
  const closeModal = () => {
    setIsOpen(false);
    setIsLoading(false);
    setFormData({});
    setErrors({});
  };

  const updateFormData = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: null }));
    }
  };

  const setError = (field, message) => {
    setErrors((prev) => ({ ...prev, [field]: message }));
  };

  const setLoading = (loading) => setIsLoading(loading);
  const setFieldError = (field, message) => setError(field, message); // Alias for compatibility

  const validateForm = (validationRules) => {
    const newErrors = {};
    let isValid = true;

    // Validate each field based on the rules
    Object.keys(validationRules).forEach((field) => {
      const rules = validationRules[field];
      const value = formData[field];

      // Check required field
      if (rules.required && (!value || value === "")) {
        newErrors[field] = rules.required;
        isValid = false;
      }

      // Check custom validation function
      if (rules.validate && typeof rules.validate === "function") {
        const customError = rules.validate(value, formData);
        if (customError) {
          newErrors[field] = customError;
          isValid = false;
        }
      }
    });

    setErrors(newErrors);
    return isValid;
  };

  return {
    isOpen,
    isLoading,
    formData,
    errors,
    openModal,
    closeModal,
    updateFormData,
    setError,
    setLoading,
    setIsLoading: setLoading, // Alias for compatibility
    setFieldError,
    validateForm,
  };
};

// Form input components
export const ModalInput = ({
  label,
  value,
  onChange,
  type = "text",
  placeholder,
  required = false,
  disabled = false,
  error,
}) => (
  <div className="modal-input-group">
    <label className="modal-label">
      {label}
      {required && <span className="text-red-500 ml-1">*</span>}
    </label>
    <input
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      required={required}
      disabled={disabled}
      className={`modal-input ${error ? "modal-input-error" : ""}`}
    />
    {error && <div className="modal-error-message">{error}</div>}
  </div>
);

export const ModalSelect = ({
  label,
  value,
  onChange,
  options = [],
  placeholder,
  required = false,
  disabled = false,
  error,
}) => (
  <div className="modal-input-group">
    <label className="modal-label">
      {label}
      {required && <span className="text-red-500 ml-1">*</span>}
    </label>
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      required={required}
      disabled={disabled}
      className={`modal-input modal-select ${error ? "modal-input-error" : ""}`}
    >
      <option value="">{placeholder}</option>
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
    {error && <div className="modal-error-message">{error}</div>}
  </div>
);

export const ModalFileInput = ({
  label,
  onChange,
  accept,
  required = false,
  disabled = false,
  error,
}) => (
  <div className="modal-input-group">
    <label className="modal-label">
      {label}
      {required && <span className="text-red-500 ml-1">*</span>}
    </label>
    <input
      type="file"
      onChange={(e) => onChange(e.target.files[0])}
      accept={accept}
      required={required}
      disabled={disabled}
      className={`modal-input modal-file-input ${
        error ? "modal-input-error" : ""
      }`}
    />
    {error && <div className="modal-error-message">{error}</div>}
  </div>
);

export default Modal;
