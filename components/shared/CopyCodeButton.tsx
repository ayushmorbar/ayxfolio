'use client';

/**
 * Copy Code Button Component
 * Adds copy functionality to code blocks
 */

import { useCallback, useState } from 'react';

interface CopyCodeButtonProps {
  code: string;
}

export default function CopyCodeButton({ code }: CopyCodeButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  }, [code]);

  return (
    <button
      type="button"
      className="copy-code-btn"
      onClick={handleCopy}
      aria-label={copied ? 'Copied!' : 'Copy code'}
    >
      {copied ? (
        <>
          <i className="ti ti-check" /> Copied!
        </>
      ) : (
        <>
          <i className="ti ti-copy" /> Copy
        </>
      )}
    </button>
  );
}
