import Image from "next/image";

export function CoverImage({ src, alt, sizes, priority = false, className }: {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  className: string;
}) {
  if (/^\/media\/[a-f0-9-]{36}\.webp$/.test(src)) {
    return <Image src={src} alt={alt} sizes={sizes} fill priority={priority} className={className} />;
  }

  return <img src={src} alt={alt} className={className} loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : undefined} decoding="async" />;
}
