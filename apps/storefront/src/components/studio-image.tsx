import Image, { type ImageProps } from "next/image";
import type { CSSProperties } from "react";

// Both themes use the same framing. CSS can swap the photo before React hydrates.
export default function StudioImage({ src, style, alt, ...rest }: ImageProps) {
  if (typeof src !== "string" || !src.startsWith("/images/studio/"))
    return <Image src={src} alt={alt} style={style} {...rest} />;
  const night = src.replace(/\.webp$/, "-dark.webp");
  const themed = { "--night-photo": 'url("' + night + '")', ...style } as CSSProperties;
  return <Image src={src} alt={alt} data-studio="" unoptimized style={themed} {...rest} />;
}
