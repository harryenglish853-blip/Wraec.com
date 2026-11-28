/** Prototype stand-in for `next/image`: a plain <img> reading files published beside the page. */
/* eslint-disable @typescript-eslint/no-unused-vars -- Next-only props are accepted and dropped. */
import type { CSSProperties, ImgHTMLAttributes } from "react";

type Props = Omit<ImgHTMLAttributes<HTMLImageElement>, "src"> & {
  src: string;
  alt: string;
  fill?: boolean;
  preload?: boolean;
  priority?: boolean;
  quality?: number;
  placeholder?: string;
};

export default function Image({ src, alt, fill, preload, priority, quality: _q, placeholder: _p, sizes: _s, style, loading, ...rest }: Props) {
  const fillStyle: CSSProperties | undefined = fill
    ? { position: "absolute", inset: 0, width: "100%", height: "100%", ...style }
    : style;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      {...rest}
      src={src.replace(/^\//, "")}
      alt={alt}
      style={fillStyle}
      loading={preload || priority ? "eager" : (loading ?? "lazy")}
      decoding="async"
    />
  );
}
