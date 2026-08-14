import { useState } from 'react';

/**
 * Image with a graceful fallback, so a broken or missing photo never leaves
 * an empty box. Pass `fallback` for a sensible stand-in; otherwise a neutral
 * placeholder is used. Lazy-loads by default.
 */
export default function SmartImage({
  src,
  alt,
  seed = 'proflame',
  fallback,
  className = '',
  ...rest
}) {
  const [current, setCurrent] = useState(src);
  const [triedFallback, setTriedFallback] = useState(false);

  const handleError = () => {
    if (fallback && !triedFallback) {
      setTriedFallback(true);
      setCurrent(fallback);
      return;
    }
    setCurrent(`https://picsum.photos/seed/${seed}/1200/700`);
  };

  return (
    <img
      src={current}
      alt={alt}
      loading="lazy"
      decoding="async"
      className={className}
      onError={handleError}
      {...rest}
    />
  );
}
