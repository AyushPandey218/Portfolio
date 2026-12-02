'use client';

import { useState } from 'react';
import Image, { type ImageProps } from 'next/image';

/** next/image with a glassy shimmer behind it until the picture has loaded. */
export default function ShimmerImage({ className = '', onLoad, ...props }: ImageProps) {
  const [loaded, setLoaded] = useState(false);
  return (
    <>
      {!loaded && <span aria-hidden="true" className="shimmer absolute inset-0" />}
      <Image
        {...props}
        alt={props.alt}
        className={`${className} transition-opacity duration-500 ${loaded ? 'opacity-100' : 'opacity-0'}`}
        onLoad={(e) => {
          setLoaded(true);
          onLoad?.(e);
        }}
      />
    </>
  );
}
