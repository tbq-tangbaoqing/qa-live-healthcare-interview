import { reactive, computed } from 'vue';
import zhCN from './zh-CN.json';
import enUS from './en-US.json';

export type LocaleKey = 'zh-CN' | 'en-US';

const messages: Record<LocaleKey, Record<string, string>> = {
  'zh-CN': zhCN,
  'en-US': enUS,
};

const localeState = reactive({
  locale: (localStorage.getItem('qa_locale') as LocaleKey) || 'zh-CN',
});

export function setLocale(locale: LocaleKey) {
  localeState.locale = locale;
  localStorage.setItem('qa_locale', locale);
}

export function useI18n() {
  const t = (key: string) => {
    const dict = messages[localeState.locale] || messages['zh-CN'];
    return dict[key] ?? key;
  };

  const locale = computed(() => localeState.locale);

  return {
    t,
    locale,
    setLocale,
  };
}
