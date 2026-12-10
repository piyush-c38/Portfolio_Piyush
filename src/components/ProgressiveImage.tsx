import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { getProgressiveImageUrls } from '@/lib/cloundinary';

interface ProgressiveImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  wrapperClassName?: string;
}

export function ProgressiveImage({
  src,
  alt,
  className,
  wrapperClassName,
  ...props
}: ProgressiveImageProps) {
  const { placeholderSrc, fullSrc } = getProgressiveImageUrls(src);
  const [isLoaded, setIsLoaded] = useState(false);
  
  useEffect(() => {
    setIsLoaded(false);
    if (!fullSrc) return;

    const img = new Image();
    img.src = fullSrc;
    img.decoding = 'async';

    img.onload = () => {
      if (img.decode) {
        img.decode().then(() => setIsLoaded(true)).catch(() => setIsLoaded(true));
      } else {
        setIsLoaded(true);
      }
    };
  }, [fullSrc]);

  return (
    <div className={cn('relative overflow-hidden bg-muted', wrapperClassName)}>
      {/* 1. Tiny Cloudinary blurred preview */}
      <img
        src={placeholderSrc}
        alt=""
        aria-hidden="true"
        className={cn(
          'h-full w-full object-cover scale-110 blur-md transition-opacity duration-500',
          isLoaded ? 'opacity-0' : 'opacity-100',
          className
        )}
      />

      {/* 2. Full optimized image */}
      <img
        src={fullSrc}
        alt={alt}
        loading="lazy"
        decoding="async"
        className={cn(
          'absolute inset-0 h-full w-full object-cover transition-opacity duration-500',
          isLoaded ? 'opacity-100' : 'opacity-0',
          className
        )}
        {...props}
      />
    </div>
  );
}
