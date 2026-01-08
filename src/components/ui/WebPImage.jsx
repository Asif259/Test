import React, { useState } from 'react';

/**
 * WebPImage Component
 * Displays WebP images with PNG fallback for browsers that don't support WebP
 * 
 * @param {string} webpSrc - Path to WebP image
 * @param {string} fallbackSrc - Path to PNG/JPG fallback image
 * @param {string} alt - Alt text for the image
 * @param {string} className - CSS classes
 * @param {object} style - Inline styles
 * @param {object} ...props - Other img attributes
 */
const WebPImage = ({ webpSrc, fallbackSrc, alt, className = '', style = {}, loading = 'lazy', fetchPriority, ...props }) => {
  const [imageError, setImageError] = useState(false);
  const [webpSupported, setWebpSupported] = useState(null);

  // Check WebP support on mount
  React.useEffect(() => {
    const checkWebPSupport = () => {
      const canvas = document.createElement('canvas');
      canvas.width = 1;
      canvas.height = 1;
      return canvas.toDataURL('image/webp').indexOf('data:image/webp') === 0;
    };
    setWebpSupported(checkWebPSupport());
  }, []);

  const handleError = () => {
    setImageError(true);
  };

  // If WebP is not supported or error occurred, use fallback
  const imageSrc = (webpSupported === false || imageError) ? fallbackSrc : webpSrc;
  const useWebP = webpSupported !== false && !imageError;

  // Use picture element for better browser optimization
  return (
    <picture>
      {useWebP && (
        <source
          srcSet={webpSrc}
          type="image/webp"
        />
      )}
      <img
        src={imageSrc}
        alt={alt}
        className={className}
        style={style}
        onError={handleError}
        loading={loading}
        decoding="async"
        fetchPriority={fetchPriority}
        {...props}
      />
    </picture>
  );
};

export default WebPImage;
