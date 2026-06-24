// ReferralLinkBox.jsx
import React, { useState } from 'react';
import { Copy, Check, ExternalLink } from 'lucide-react';

export default function ReferralLinkBox({ code }) {
  const [copied, setCopied] = useState(false);
  const appUrl = import.meta.env.VITE_APP_URL || window.location.origin;
  const referralLink = `${appUrl}/ref/${code}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(referralLink);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  return (
    <div className="bg-brand-base p-4 border border-brand-border rounded-[6px]">
      <label className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider block mb-1.5">
        Your Unique Referral UTM Link
      </label>
      
      <div className="flex gap-2">
        <div className="relative flex-1 min-w-0">
          <input
            type="text"
            readOnly
            value={referralLink}
            className="brand-input pr-10 text-xs text-brand-accent border-brand-border bg-brand-base font-mono truncate"
          />
          <a
            href={referralLink}
            target="_blank"
            rel="noopener noreferrer"
            className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-brand-accent transition-colors"
            title="Open referral link directly to test clicks"
          >
            <ExternalLink size={14} />
          </a>
        </div>

        <button
          onClick={handleCopy}
          className="brand-btn-primary px-4 min-h-[48px] flex items-center justify-center gap-2 font-bold text-xs uppercase cursor-pointer"
          style={{ whiteSpace: 'nowrap' }}
        >
          {copied ? (
            <>
              <Check size={14} />
              <span>Copied</span>
            </>
          ) : (
            <>
              <Copy size={14} />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>
      
      <p className="text-[10px] text-zinc-500 mt-2">
        Share this link in your video caption, description, or bio. Clicks and registrations will be tracked automatically.
      </p>
    </div>
  );
}
