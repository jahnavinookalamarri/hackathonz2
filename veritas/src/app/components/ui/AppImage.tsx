"use client";

import Image from "next/image";
import { useState } from "react";
import clsx from "clsx";

interface AppImageProps {
  src?: string;
  alt: string;
  className?: string;
  fill?: boolean;
  width?: number;
  height?: number;
}

export default function AppImage({ src, alt, className, fill, width, height }: AppImageProps) {
  const [errored, setErrored] = useState(false);
  const resolved = !src || errored ? "/assets/images/no_image.png" : src;

  if (fill) {
    return (
      <div className={clsx("relative overflow-hidden bg-ink-100", className)}>
        <Image
          src={resolved}
          alt={alt}
          fill
          className="object-cover"
          onError={() => setErrored(true)}
          sizes="(max-width: 768px) 100vw, 33vw"
        />
      </div>
    );
  }

  return (
    <Image
      src={resolved}
      alt={alt}
      width={width ?? 400}
      height={height ?? 240}
      className={clsx("object-cover", className)}
      onError={() => setErrored(true)}
    />
  );
}
