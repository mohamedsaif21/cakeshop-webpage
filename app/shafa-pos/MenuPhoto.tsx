"use client";
import Image from "next/image";
import { useState } from "react";
import s from "./PosApp.module.css";

type Props = {
  src?: string;
  alt: string;
  sizes: string;
  imgClassName?: string;
  placeholderClassName?: string;
  iconSize?: number;
};

export default function MenuPhoto({
  src,
  alt,
  sizes,
  imgClassName,
  placeholderClassName,
  iconSize = 28,
}: Props) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div className={placeholderClassName ?? s.foodPlaceholder} aria-hidden>
        <svg
          width={iconSize}
          height={iconSize}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden
        >
          <path d="M4 14h16v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-5Z" />
          <path d="M4 14c0-2 2-3 4-3 1.5 0 2.5 1 4 1s2.5-1 4-1c2 0 4 1 4 3" />
        </svg>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      className={imgClassName}
      onError={() => setFailed(true)}
    />
  );
}
