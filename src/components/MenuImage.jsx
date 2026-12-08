import React, { useState } from 'react';

const FALLBACK_IMAGE = '/images/menu/fallback.jpg';

export default function MenuImage({
  src,
  alt,
  className = '',
  loading = 'lazy',
  decoding = 'async',
}) {
  const [imgSrc, setImgSrc] = useState(src || FALLBACK_IMAGE);
  const [loaded, setLoaded] = useState(false);

  const handleError = () => {
    if (imgSrc !== FALLBACK_IMAGE) {
      setImgSrc(FALLBACK_IMAGE);
    }
  };

  return (
    <img
      src={imgSrc}
      alt={alt}
      loading={loading}
      decoding={decoding}
      onLoad={() => setLoaded(true)}
      onError={handleError}
      className={`${className} transition-opacity duration-300 ${
        loaded ? 'opacity-100' : 'opacity-85'
      }`}
    />
  );
}
