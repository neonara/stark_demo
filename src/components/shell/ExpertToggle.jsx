'use client';
import { useTranslation } from 'react-i18next';
import { useSlice } from '@/mocks/store';
import Toggle from '@/components/ui/Toggle';
import notify from '@/components/ui/notify';

/** « Mode expert BÊTA » switch (header). Turning it on adds « Explorateur de données » to the menu. */
export default function ExpertToggle() {
  const { t } = useTranslation();
  const [prefs, setPrefs] = useSlice('prefs');
  const on = !!prefs.expert;
  return (
    <span className="flex items-center gap-2 text-[13px] font-semibold text-ink">
      {t('header.expertMode')}
      <span className="bg-brand-soft text-violet text-[10px] font-extrabold tracking-[.06em] px-[7px] py-0.5 rounded-[10px]">{t('header.beta')}</span>
      <Toggle checked={on} label={on ? t('header.expertDisable') : t('header.expertEnable')}
        onChange={(v) => { setPrefs({ ...prefs, expert: v }); notify.info(v ? t('header.expertOnToast') : t('header.expertOffToast')); }} />
    </span>
  );
}
