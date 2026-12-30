import type { ReactNode } from 'react';
import { useIndex } from '../data';
import { useT, useTitle } from '../i18n';
import { Link } from '../router';
import type { Key } from '../strings';
import { ui } from '../ui';
import { AI_MODELS, ERROR_EMAIL } from '../components/bits';

function Block({ id, h, children }: { id: string; h: Key; children: ReactNode }) {
  const t = useT();
  return (
    <section
      id={id}
      aria-labelledby={`${id}-h`}
      className="mt-9 max-w-[760px] scroll-mt-4 border-t border-ink pt-4 [&_p]:text-[15.5px] [&_p]:leading-[1.65] [&_p]:text-ink-2"
    >
      <h2 className={ui.sectionH} id={`${id}-h`}>
        {t(h)}
      </h2>
      {children}
    </section>
  );
}

export function Disclaimer() {
  const t = useT();
  const { data: index } = useIndex();
  useTitle(t('disclaimerTitle'));
  const from = index ? Math.min(...index.years) : 2022;
  const to = index ? Math.max(...index.years) : 2025;
  const [beforeEmail, afterEmail] = t('dataErrorP', { email: '\u0000' }).split('\u0000');

  return (
    <article>
      <div className={ui.pageHead}>
        <h1 className={ui.h1}>{t('disclaimerTitle')}</h1>
        <p className={ui.lede}>{t('disclaimerLede')}</p>
      </div>

      <Block id="independent" h="discWhoH">
        <p>{t('discWhoP')}</p>
      </Block>

      <Block id="sources" h="discSourceH">
        <p>{t('discSourceP1', { from, to })}</p>
        <p>{t('discSourceP2')}</p>
      </Block>

      <Block id="interpretation" h="discOursH">
        <p>{t('discOursP')}</p>
        <p>
          <Link to="/data">{t('discOursLink')}</Link>
        </p>
      </Block>

      <Block id="ai" h="discAiH">
        <p>{t('aiNote', { models: AI_MODELS })}</p>
      </Block>

      <Block id="no-accusations" h="discNoAccuseH">
        <p>{t('discNoAccuseP1')}</p>
        <p>{t('discNoAccuseP2')}</p>
      </Block>

      <Block id="translations" h="discLangH">
        <p>{t('discLangP')}</p>
      </Block>

      <Block id="report-error" h="dataErrorH">
        <p>
          {beforeEmail}
          <a href={`mailto:${ERROR_EMAIL}`}>{ERROR_EMAIL}</a>
          {afterEmail}
        </p>
      </Block>
    </article>
  );
}
