
import Image from "next/image";

type OptimizedImageProps = {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
};

export default function OptimizedImage({
  src,
  alt,
  className = "",
  sizes = "100vw",
}: OptimizedImageProps) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        className="object-cover"
      />
    </div>
  );
}
