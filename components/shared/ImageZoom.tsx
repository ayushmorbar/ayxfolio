'use client';

import type { Zoom } from 'medium-zoom';
import mediumZoom from 'medium-zoom';
import { useEffect, useRef } from 'react';

/**
 * Enables image zoom for images with medium-zoom
 */
export default function ImageZoom() {
  const zoomRef = useRef<Zoom | null>(null);

  useEffect(() => {
    // Initialize medium-zoom
    // We select images that don't have existing zoom listeners if possible, but
    // medium-zoom handles multiple calls gracefully usually.
    // In al-folio, it targets [data-zoomable] or all images in post content.
    // For now, let's target all images in .post-content to be safe.

    const images = document.querySelectorAll('.post-content img, .markdown-body img');

    if (images.length > 0) {
      // Get theme background color for overlay
      const style = getComputedStyle(document.body);
      const bgColor = style.getPropertyValue('--global-bg-color') || '#fff';

      zoomRef.current = mediumZoom(images, {
        background: bgColor,
        margin: 24,
      });

      // Update background on theme change if needed (would need to listen to theme change)
    }

    return () => {
      if (zoomRef.current) {
        zoomRef.current.detach();
      }
    };
  }, []);

  return null;
}
