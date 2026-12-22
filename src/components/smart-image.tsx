import { useState } from "react";

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  eager?: boolean;
}

/** Plain image with fade-in on load; used everywhere instead of next/image. */
export function SmartImage({
  src,
  alt,
  className = "",
  imgClassName = "",
  eager = false,
}: SmartImageProps) {
  const [loaded, setLoaded] = useState(false);

  return (
    <span className={`block overflow-hidden ${className}`}>
      <img
        src={src}
        alt={alt}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        onLoad={() => setLoaded(true)}
        className={`h-full w-full object-cover transition-opacity duration-700 ${
          loaded ? "opacity-100" : "opacity-0"
        } ${imgClassName}`}
      />
    </span>
  );
}
