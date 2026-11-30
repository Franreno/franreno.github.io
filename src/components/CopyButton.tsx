'use client';

import { useState } from 'react';

export function CopyButton({ text, label = 'Copy citation' }: { text: string; label?: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // Clipboard can be blocked; the citation stays visible to copy by hand.
    }
  };

  return (
    <button type="button" className="btn go" onClick={copy}>
      {copied ? 'Copied' : label}
    </button>
  );
}
