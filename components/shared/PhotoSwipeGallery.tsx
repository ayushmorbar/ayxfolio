/**
 * PhotoSwipe Gallery Component
 * Equivalent to al-folio's photoswipe-setup.js
 *
 * Modern React implementation using PhotoSwipe 5
 */

'use client';

import 'photoswipe/style.css';
import type { ReactNode } from 'react';
import { useEffect, useRef } from 'react';

interface PhotoSwipeGalleryProps {
  children: ReactNode;
  className?: string;
  id?: string;
}

/**
 * PhotoSwipe Gallery Wrapper
 *
 * Usage:
 * <PhotoSwipeGallery>
 *   <a href="/img/large.jpg" data-pswp-width="1200" data-pswp-height="800">
 *     <img src="/img/thumb.jpg" alt="..." />
 *   </a>
 * </PhotoSwipeGallery>
 */
export function PhotoSwipeGallery({ children, className = '', id }: PhotoSwipeGalleryProps) {
  const galleryRef = useRef<HTMLDivElement>(null);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const pswpRef = useRef<any>(null);

  useEffect(() => {
    // Dynamic import for PhotoSwipe (client-side only)
    async function initPhotoSwipe() {
      // Note: You'll need to install photoswipe:
      // pnpm add photoswipe
      try {
        const PhotoSwipeLightbox = (await import('photoswipe/lightbox')).default;
        const PhotoSwipe = (await import('photoswipe')).default;

        if (galleryRef.current && !pswpRef.current) {
          pswpRef.current = new PhotoSwipeLightbox({
            gallery: galleryRef.current,
            children: 'a',
            pswpModule: PhotoSwipe,
          });
          pswpRef.current.init();
        }
      } catch {
        console.log('PhotoSwipe not installed. Run: pnpm add photoswipe');
      }
    }

    initPhotoSwipe();

    return () => {
      if (pswpRef.current) {
        pswpRef.current.destroy();
        pswpRef.current = null;
      }
    };
  }, []);

  return (
    <div ref={galleryRef} className={`pswp-gallery ${className}`} id={id}>
      {children}
    </div>
  );
}

/**
 * PhotoSwipe Image Item
 * Convenience component for images in the gallery
 */
interface PhotoSwipeImageProps {
  src: string;
  thumb?: string;
  width: number;
  height: number;
  alt: string;
  className?: string;
}

export function PhotoSwipeImage({
  src,
  thumb,
  width,
  height,
  alt,
  className = '',
}: PhotoSwipeImageProps) {
  return (
    <a
      href={src}
      data-pswp-width={width}
      data-pswp-height={height}
      target="_blank"
      rel="noreferrer"
    >
      <img src={thumb || src} alt={alt} className={className} loading="lazy" />
    </a>
  );
}
