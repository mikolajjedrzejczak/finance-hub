'use client';

import { useState } from 'react';
import { Check, LinkIcon } from 'lucide-react';

export function CopyLinkButton({ invoiceId }: { invoiceId: string }) {
  const [copied, setCopied] = useState(false);

  async function copyLink() {
    const url = new URL(
      `/public/invoice/${encodeURIComponent(invoiceId)}`,
      window.location.origin,
    ).href;

    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      window.prompt('Skopiuj publiczny link do faktury', url);
    }
  }

  return (
    <button
      type="button"
      onClick={copyLink}
      aria-label={copied ? 'Skopiowano link' : 'Kopiuj publiczny link'}
      title={copied ? 'Skopiowano link' : 'Kopiuj publiczny link'}
      className="cursor-pointer rounded-md p-2 text-gray-500 hover:text-blue-600"
    >
      {copied ? <Check className="h-4 w-4 text-green-600" /> : <LinkIcon className="h-4 w-4" />}
    </button>
  );
}
