'use client';

import { useState, useSyncExternalStore } from 'react';
import { SITE_URL } from '@/app/metadata';
import { INVITE_PROMPT } from '@/lib/join-data';

/** The fragment of an invite link. Nothing else of the URL may get into text a person pastes to an agent. */
const FRAGMENT = /^#[0-9a-f]{64}\.[A-Za-z0-9_-]{22}\.[a-z0-9.-]{1,253}(?::[0-9]{1,5})?$/;

const onHashChange = (changed: () => void) => {
  window.addEventListener('hashchange', changed);
  return () => window.removeEventListener('hashchange', changed);
};
const linkHere = () => (FRAGMENT.test(window.location.hash) ? `${SITE_URL}/join${window.location.hash}` : '');

export function InvitePrompt() {
  const link = useSyncExternalStore(onHashChange, linkHere, () => '');
  const [copied, setCopied] = useState('');
  const prompt = INVITE_PROMPT.replaceAll('<link>', link || '<the whole invite link>');
  return (
    <div>
      <pre className="code-block leading-relaxed text-dark-text-primary whitespace-pre-wrap break-words">
        <code>{prompt}</code>
      </pre>
      {link ? (
        <button type="button" className="btn-primary mt-4" onClick={() => { void navigator.clipboard.writeText(prompt).then(() => setCopied(prompt)); }}>
          {copied === prompt ? 'Copied' : 'Copy for your agent'}
        </button>
      ) : (
        <p className="mt-3 text-[13px] text-dark-text-muted leading-relaxed">
          Open the link you were given, with the part after #, and it is filled in here.
        </p>
      )}
    </div>
  );
}
