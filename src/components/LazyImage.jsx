import { useState } from "react";

export default function LazyImage({ src, className, alt = "" }) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className={`relative overflow-hidden ${className}`}>
      <img
        src={src}
        alt={alt}
        onLoad={() => setLoaded(true)}
        className="h-full w-full object-cover transition-all duration-700 ease-out"
        style={{
          filter: loaded ? "blur(0px)" : "blur(16px)",
          transform: loaded ? "scale(1)" : "scale(1.08)",
          opacity: loaded ? 1 : 0.6,
        }}
      />
    </div>
  );
}