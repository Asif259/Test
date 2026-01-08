import React, { useState } from 'react';

/**
 * ResponsiveWebPImage Component
 * Displays WebP images with responsive srcset and PNG fallback
 * Automatically generates srcset for different screen sizes
 * 
 * @param {string|array} webpSrc - Path to WebP image or array of {src, width} objects for srcset
 * @param {string} fallbackSrc - Path to PNG/JPG fallback image
 * @param {string} alt - Alt text for the image
 * @param {string} className - CSS classes
 * @param {object} style - Inline styles
 * @param {string} sizes - Sizes attribute for responsive images
 * @param {number} width - Width attribute
 * @param {number} height - Height attribute
 * @param {object} ...props - Other img attributes
 */
const ResponsiveWebPImage = ({ 
  webpSrc, 
  fallbackSrc, 
  alt, 
  className = '', 
  style = {}, 
  sizes,
  width,
  height,
  loading = 'lazy',
  fetchPriority,
  ...props 
}) => {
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

  // Generate srcset from array or single source
  const generateSrcSet = () => {
    if (Array.isArray(webpSrc)) {
      return webpSrc.map(item => `${item.src} ${item.width}w`).join(', ');
    }
    return null; // Single source, no srcset
  };

  // If WebP is not supported or error occurred, use fallback
  const useWebP = webpSupported !== false && !imageError;
  const srcset = generateSrcSet();
  const imageSrc = useWebP ? (Array.isArray(webpSrc) ? webpSrc[webpSrc.length - 1].src : webpSrc) : fallbackSrc;

  return (
    <picture>
      {useWebP && srcset && (
        <source
          srcSet={srcset}
          sizes={sizes}
          type="image/webp"
        />
      )}
      {useWebP && !srcset && (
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
        width={width}
        height={height}
        sizes={sizes}
        {...props}
      />
    </picture>
  );
};

export default ResponsiveWebPImage;
