import { statSync } from "node:fs";
import { join } from "node:path";
import Image from "next/image";
import { ImageIcon } from "lucide-react";

type SmartImageProps = {
  src?: string;
  alt: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
  imageClassName?: string;
};

function hasLocalImage(src: string | undefined): src is string {
  if (!src || !/^\/images\/[a-z0-9][a-z0-9._/-]*$/i.test(src)) {
    return false;
  }

  const segments = src.slice(1).split("/");

  if (segments.some((segment) => !segment || segment === "." || segment === "..")) {
    return false;
  }

  return statSync(join(process.cwd(), "public", ...segments), {
    throwIfNoEntry: false,
  })?.isFile() ?? false;
}

export function SmartImage({
  src,
  alt,
  sizes = "(max-width: 768px) 100vw, 50vw",
  priority = false,
  className = "",
  imageClassName = "",
}: SmartImageProps) {
  return (
    <div
      className={`relative isolate aspect-[4/3] overflow-hidden rounded-3xl bg-base-200 ${className}`}
    >
      {hasLocalImage(src) ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          preload={priority}
          className={`object-cover ${imageClassName}`}
        />
      ) : (
        <div
          aria-hidden="true"
          className="absolute inset-0 grid place-items-center bg-linear-to-br from-primary/30 via-base-200 to-accent/20"
        >
          <span className="grid size-16 place-items-center rounded-box border border-base-300 bg-base-100/85 text-primary">
            <ImageIcon size={28} />
          </span>
        </div>
      )}
    </div>
  );
}