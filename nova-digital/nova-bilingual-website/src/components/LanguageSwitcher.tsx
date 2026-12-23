import { useLanguage } from '@/hooks/useLanguage';

interface LanguageSwitcherProps {
  compact?: boolean;
}

export function LanguageSwitcher({ compact = false }: LanguageSwitcherProps) {
  const { language, setLanguage, t } = useLanguage();

  return (
    <div
      role="group"
      aria-label={t.navAria.languageSwitch}
      className="inline-flex shrink-0 items-center rounded-full border border-[#DCE5F2] bg-[#F8FAFC] p-0.5 shadow-[0_1px_2px_rgba(11,31,58,0.04)] sm:p-1"
    >
      <button
        type="button"
        onClick={() => setLanguage('en')}
        aria-pressed={language === 'en'}
        className={`min-h-[32px] whitespace-nowrap rounded-full transition-colors duration-150 ${
          compact ? 'px-2.5 text-[11px] sm:px-3.5 sm:text-xs' : 'px-4 text-xs'
        } font-semibold ${
          language === 'en'
            ? 'bg-[#0B1F3A] text-white shadow-xs'
            : 'text-[#495568] hover:text-[#0B1F3A]'
        }`}
        style={{ fontFamily: 'var(--font-latin)' }}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLanguage('ar')}
        aria-pressed={language === 'ar'}
        className={`min-h-[32px] whitespace-nowrap rounded-full transition-colors duration-150 ${
          compact ? 'px-2.5 text-[11px] sm:px-3.5 sm:text-xs' : 'px-4 text-xs'
        } font-semibold ${
          language === 'ar'
            ? 'bg-[#0B1F3A] text-white shadow-xs'
            : 'text-[#495568] hover:text-[#0B1F3A]'
        }`}
        style={{ fontFamily: 'var(--font-arabic)' }}
      >
        العربية
      </button>
    </div>
  );
}
