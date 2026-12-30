import { useEffect, useRef, useState } from 'react';
import { useLang } from '../i18n';
import { Link, useRouter } from '../router';
import { LANGS } from '../strings';
import { cx, ui } from '../ui';
import { AI_MODELS, ERROR_EMAIL } from './bits';

// Shown until the reader accepts it: the data is COA's, Better Bukidnon only interpreted it
// with AI's help, and it may contain mistakes. It stays off the Disclaimer page, which it
// links to, so that page can be read first. The choice is kept in localStorage. If the
// notice's meaning changes, change ACCEPTED so that everyone sees it again.

const STORE_KEY = 'ar-notice';
const ACCEPTED = '1';

function saved(): boolean {
  try {
    return localStorage.getItem(STORE_KEY) === ACCEPTED;
  } catch {
    return false; /* storage blocked: ask on each visit */
  }
}

export function Notice() {
  const { lang, setLang, t } = useLang();
  const { path } = useRouter();
  const [accepted, setAccepted] = useState(saved);
  const hidden = accepted || path === '/disclaimer';
  const dialog = useRef<HTMLDialogElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (hidden || !dialog.current || dialog.current.open) return;
    dialog.current.showModal();
    heading.current?.focus();
  }, [hidden]);

  if (hidden) return null;

  // Browsers don't always let a page cancel Esc or the back gesture, so if the notice
  // closes without being accepted, open it again. (Once accepted, it is gone by then.)
  const reopen = () => {
    if (!dialog.current || dialog.current.open) return;
    dialog.current.showModal();
    heading.current?.focus();
  };

  const accept = () => {
    try {
      localStorage.setItem(STORE_KEY, ACCEPTED);
    } catch {
      /* storage blocked */
    }
    dialog.current?.close(); // gives the page back its focus and scrolling
    setAccepted(true);
  };

  const [beforeEmail, afterEmail] = t('noticeReport', { email: '\u0000' }).split('\u0000');

  return (
    <dialog
      ref={dialog}
      aria-labelledby="notice-h"
      aria-describedby="notice-p"
      onCancel={(e) => e.preventDefault()}
      onClose={reopen}
      className="m-auto max-h-[calc(100dvh-32px)] w-[calc(100%-32px)] max-w-[560px] overflow-y-auto border border-ink bg-paper p-5 text-ink backdrop:bg-black/60 md:p-7"
    >
      <div className={cx(ui.segmented, 'mb-5')} role="group" aria-label={t('langLabel')}>
        {LANGS.map((l) => (
          <button
            key={l}
            type="button"
            lang={l}
            className={ui.segmentedBtnSmall}
            aria-pressed={l === lang}
            onClick={() => setLang(l)}
          >
            {l.toUpperCase()}
          </button>
        ))}
      </div>
      <h2 ref={heading} id="notice-h" tabIndex={-1} className={cx(ui.sectionH, 'focus:outline-none')}>
        {t('noticeH')}
      </h2>
      <div id="notice-p" className="text-ink-2">
        <p>{t('noticeSource')}</p>
        <p>
          <strong>{t('aiH')}</strong> {t('aiNote', { models: AI_MODELS })} <Link to="/disclaimer">{t('aiMore')}</Link>
        </p>
        <p>
          {beforeEmail}
          <a href={`mailto:${ERROR_EMAIL}`}>{ERROR_EMAIL}</a>
          {afterEmail}
        </p>
      </div>
      <button type="button" className={cx(ui.btn, 'mt-2 w-full')} onClick={accept}>
        {t('noticeAccept')}
      </button>
    </dialog>
  );
}
