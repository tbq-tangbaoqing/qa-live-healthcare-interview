import { reactive, computed } from 'vue';
import zhCN from './zh-CN.json';
import enUS from './en-US.json';
import doctorsEnUS from './doctors.en-US.json';

export type LocaleKey = 'zh-CN' | 'en-US';

export interface DoctorLike {
  id: string;
  name: string;
  title: string;
  department: string;
  experience: string;
  specialties: string[];
}

interface DoctorI18n {
  name: string;
  title: string;
  department: string;
  experience: string;
  specialties: string[];
}

const messages: Record<LocaleKey, Record<string, string>> = {
  'zh-CN': zhCN,
  'en-US': enUS,
};

const doctorMessages: Record<LocaleKey, Record<string, DoctorI18n>> = {
  'zh-CN': {},
  'en-US': doctorsEnUS as Record<string, DoctorI18n>,
};

const localeState = reactive({
  locale: (localStorage.getItem('qa_locale') as LocaleKey) || 'zh-CN',
});

export function setLocale(locale: LocaleKey) {
  localeState.locale = locale;
  localStorage.setItem('qa_locale', locale);
}

/** Homepage-only doctor field localization; falls back to API text. */
export function localizeDoctor<T extends DoctorLike>(doctor: T): T & DoctorI18n {
  const pack = doctorMessages[localeState.locale]?.[doctor.id];
  if (!pack) {
    return doctor;
  }
  return {
    ...doctor,
    name: pack.name,
    title: pack.title,
    department: pack.department,
    experience: pack.experience,
    specialties: pack.specialties,
  };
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
    localizeDoctor,
  };
}
